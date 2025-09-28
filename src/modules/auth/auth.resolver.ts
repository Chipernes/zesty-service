import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { User } from '../zesty/user/user.entity';
import { CreateUserInput } from '../zesty/user/user.inputs';
import { SignInInput } from './auth.inputs';
import { AuthService } from './auth.service';

import { AuthPayload } from './auth.types';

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
}
