import { UseGuards } from '@nestjs/common';
import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { User } from '../zesty/user/user.entity';
import { CreateUserInput } from '../zesty/user/user.inputs';
import { RefreshInput, SignInInput } from './auth.inputs';
import { AuthService } from './auth.service';
import { AuthPayload, RefreshPayload } from './auth.types';
import { GqlRefreshGuard } from './guards/gql-refresh-quard/gql-refresh.guard';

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
  ): Promise<AuthPayload> {
    const user = await this.authService.validateLocalUser(signInInput);
    return this.authService.login(user);
  }

  @UseGuards(GqlRefreshGuard)
  @Mutation(() => RefreshPayload)
  async refresh(
    @Args('refreshInput') refreshInput: RefreshInput,
  ): Promise<RefreshPayload> {
    return this.authService.generateToken(refreshInput.userId);
  }
}
