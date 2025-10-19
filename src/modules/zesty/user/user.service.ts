import { Injectable } from '@nestjs/common';
import { UserActions } from './user.actions';
import { User } from './user.entity';
import { CreateUserInput, UpdateUserInput } from './user.inputs';

@Injectable()
export class UserService {
  constructor(
    private readonly actions: UserActions,
  ) {}

  async create(createUserInput: CreateUserInput): Promise<User> {
    return this.actions.saveNewUserToDb(createUserInput);
  }

  async findAll(): Promise<User[]> {
    return this.actions.findAllUsers();
  }

  async findOne(id: string): Promise<User> {
    return this.actions.findUserById(id);
  }

  async findByLogin(login: string): Promise<User> {
    return this.actions.findUserByLogin(login);
  }

  async findByEmail(email: string): Promise<User> {
    return this.actions.findUserByEmail(email);
  }

  async findByLoginOrEmail(identifier: string): Promise<User> {
    return this.actions.findUserByLoginOrEmail(identifier);
  }

  async update(id: string, updateUserInput: UpdateUserInput): Promise<User> {
    return this.actions.updateUserById(id, updateUserInput);
  }

  async remove(id: string): Promise<User> {
    return this.actions.removeUserById(id);
  }
}
