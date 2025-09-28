import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserRole } from '../../basics/enums/common.enums';
import { User } from '../zesty/user/user.entity';
import { CreateUserInput } from '../zesty/user/user.inputs';
import { UserService } from '../zesty/user/user.service';
import { SignInInput } from './auth.inputs';
import { AuthJwtPyLoad, AuthPayload, JwtUser } from './auth.types';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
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

  async login(user: User): Promise<AuthPayload> {
    const { accessToken } = await this.generateToken(user.id);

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

  async generateToken(userId: string): Promise<{ accessToken: string }> {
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
}
