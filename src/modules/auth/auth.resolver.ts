import { Resolver, Mutation, Args, Context } from '@nestjs/graphql';
import { User } from '../zesty/user/user.entity';
import { CreateUserInput } from '../zesty/user/user.inputs';
import { SignInInput } from './auth.inputs';
import { AuthService } from './auth.service';
import { AuthResponse, RefreshResponse } from './auth.types';

@Resolver(() => User)
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => User)
  signUp(
    @Args('createUserInput') createUserInput: CreateUserInput,
  ): Promise<User> {
    return this.authService.registerUser(createUserInput);
  }

  @Mutation(() => AuthResponse)
  async signIn(
    @Args('signInInput') signInInput: SignInInput,
      @Context() context,
  ): Promise<AuthResponse> {
    const user = await this.authService.validateLocalUser(signInInput);
    const { accessToken } = await this.authService.loginUser(user, context);

    return {
      userId: user.id,
      role: user.role,
      accessToken,
    };
  }

  @Mutation(() => RefreshResponse)
  async refresh(
    @Context() context,
  ): Promise<RefreshResponse> {
    const { userId } = await this.authService.verifyRefreshToken(context);

    return this.authService.generateAccessToken(userId);
  }
}
