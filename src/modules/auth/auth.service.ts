import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { isProduction } from '../../basics/config/config';
import { UserRole } from '../../basics/enums/common.enums';
import { User } from '../zesty/user/user.entity';
import { CreateUserInput } from '../zesty/user/user.inputs';
import { UserService } from '../zesty/user/user.service';
import { SignInInput } from './auth.inputs';
import { AuthJwtPyLoad, AuthResponse, JwtUser } from './auth.types';
import refreshJwtConfig from './config/refresh-jwt.config';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
    @Inject(refreshJwtConfig.KEY)
    private refreshTokenConfig: ConfigType<typeof refreshJwtConfig>,
  ) {}

  async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
  }

  async comparePasswords(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  async registerUser(createUserInput: CreateUserInput): Promise<User> {
    const hashedPassword = await this.hashPassword(createUserInput.password);
    const newUser: CreateUserInput = {
      ...createUserInput,
      password: hashedPassword,
      role: UserRole.GUEST,
    };

    const createdUser = await this.userService.create(newUser);

    return createdUser;
  }

  async loginUser(user: User, context): Promise<AuthResponse> {
    const { accessToken } = await this.generateAccessToken(user.id);

    const refreshTokenUserPayload = { sub: user.id };
    const refreshToken = this.jwtService.sign(refreshTokenUserPayload, this.refreshTokenConfig);

    context.res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
      path: '/',
      maxAge: 60 * 60 * 1000,
    });

    return {
      userId: user.id,
      role: user.role,
      accessToken,
    };
  }

  async validateLocalUser({ email, login, password }: SignInInput): Promise<User> {
    const identifier = email || login;
    const user = await this.userService.findByLoginOrEmail(identifier || '');
    const isPasswordMatches = await this.comparePasswords(password, user.password);

    if (!isPasswordMatches) {
      throw new UnauthorizedException('Invalid Credentials');
    }

    return user;
  }

  async generateAccessToken(userId: string): Promise<{ accessToken: string }> {
    const payLoad: AuthJwtPyLoad = {
      sub: {
        userId,
      },
    };
    const accessToken = await this.jwtService.signAsync(payLoad);

    return { accessToken };
  }

  async validateJwtUser(userId: string): Promise<JwtUser> {
    const user = await this.userService.findOne(userId);
    const jwtUser: JwtUser = {
      userId: user.id,
      role: user.role,
    };

    return jwtUser;
  }

  async verifyRefreshToken(context): Promise<{ userId: string }> {
    const refreshToken = context.req.cookies?.refreshToken;

    if (!refreshToken) {
      throw new UnauthorizedException('No refresh token');
    }

    try {
      const payload = await this.jwtService.verifyAsync(refreshToken, this.refreshTokenConfig);

      return { userId: payload.sub };
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }
}
