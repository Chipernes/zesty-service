import { UnauthorizedException } from '@nestjs/common';
import { Resolver, Mutation, Args, Context } from '@nestjs/graphql';
import { Request, Response } from 'express';
import { User } from '../zesty/user/user.entity';
import { CreateUserInput } from '../zesty/user/user.inputs';
import { RefreshInput, SignInInput } from './auth.inputs';
import { AuthService } from './auth.service';
import { AuthPayload, RefreshPayload } from './auth.types';

@Resolver(() => User)
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => User)
  signUp(
    @Args('createUserInput') createUserInput: CreateUserInput,
  ): Promise<User> {
    return this.authService.registerUser(createUserInput);
  }

  @Mutation(() => AuthPayload)
  async signIn(
    @Args('signInInput') signInInput: SignInInput,
      @Context() context: { res: Response },
  ): Promise<AuthPayload> {
    const user = await this.authService.validateLocalUser(signInInput);
    const { accessToken, refreshToken } = await this.authService.login(user);
    console.log(accessToken);
    console.log(refreshToken);
    context.res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      path: '/',
      maxAge: 30 * 1000, // 7 днів
    });

    return {
      userId: user.id,
      role: user.role,
      accessToken,
    };
  }

  // @UseGuards(GqlRefreshGuard)
  @Mutation(() => RefreshPayload)
  async refresh(
    @Args('refreshInput') refreshInput: RefreshInput,
      @Context() context: { req: Request },
  ): Promise<RefreshPayload> {
    const refreshToken = context.req.cookies?.refreshToken;
    if (!refreshToken) {
      throw new UnauthorizedException('No refresh token');
    }
    console.log(refreshToken);

    const { userId } = await this.authService.verifyRefreshToken(refreshToken);
    return this.authService.generateToken(userId);
  }
}
