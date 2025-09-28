import { UseGuards } from '@nestjs/common';
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { GqlJwtGuard } from '../../auth/guards/gql-jwt-quard/gql-jwt.guard';
import { User } from './user.entity';
import { CreateUserInput, UpdateUserInput } from './user.inputs';
import { UserService } from './user.service';

@Resolver(() => User)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Mutation(() => User)
  createUser(
    @Args('createUserInput') createUserInput: CreateUserInput,
  ): Promise<User> {
    return this.userService.create(createUserInput);
  }

  @Query(() => [User])
  findAllUsers(): Promise<User[]> {
    return this.userService.findAll();
  }

  @UseGuards(GqlJwtGuard)
  @Query(() => User)
  findOneUser(
    @Args('id', { type: () => String }) id: string,
  ): Promise<User> {
    return this.userService.findOne(id);
  }

  @Query(() => User)
  findUserByLogin(
    @Args('login', { type: () => String }) login: string,
  ): Promise<User> {
    return this.userService.findByLogin(login);
  }

  @Query(() => User)
  findUserByEmail(
    @Args('email', { type: () => String }) email: string,
  ): Promise<User> {
    return this.userService.findByEmail(email);
  }

  @Query(() => User)
  findUserByLoginOrEmail(
    @Args('identifier', { type: () => String }) identifier: string,
  ): Promise<User> {
    return this.userService.findByLoginOrEmail(identifier);
  }

  @UseGuards(GqlJwtGuard)
  @Mutation(() => User)
  updateUser(
    @Args('id', { type: () => String }) id: string,
      @Args('updateUserInput') updateUserInput: UpdateUserInput,
  ): Promise<User> {
    return this.userService.update(id, updateUserInput);
  }

  @Mutation(() => User)
  removeUser(
    @Args('id', { type: () => String }) id: string,
  ): Promise<User> {
    return this.userService.remove(id);
  }
}
