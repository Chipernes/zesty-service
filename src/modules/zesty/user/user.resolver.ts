import { UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UserRole } from '../../../basics/enums/common.enums';
import type { JwtUser } from '../../auth/auth.types';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { Roles } from '../../auth/decorators/roles.decorator';
import { GqlJwtGuard } from '../../auth/guards/gql-jwt-quard/gql-jwt.guard';
import { RolesGuard } from '../../auth/guards/roles/roles.guard';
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

  @Roles(UserRole.ADMINISTRATION, UserRole.ADMIN)
  @UseGuards(RolesGuard)
  @UseGuards(GqlJwtGuard)
  @Mutation(() => User)
  updateUser(
    @CurrentUser() user: JwtUser,
      @Args('updateUserInput') updateUserInput: UpdateUserInput,
  ): Promise<User> {
    return this.userService.update(user.userId, updateUserInput);
  }

  @Mutation(() => User)
  removeUser(
    @Args('id', { type: () => String }) id: string,
  ): Promise<User> {
    return this.userService.remove(id);
  }
}
