import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UserRole } from '../../basics/enums/common.enums';
import { User } from '../zesty/user/user.entity';
import { CreateUserInput } from '../zesty/user/user.inputs';
import { AuthActions } from './auth.actions';

@Injectable()
export class AuthService {
  constructor(
    private readonly actions: AuthActions,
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

    const createdUser = await this.actions.saveNewUserToDb(newUser);

    return createdUser;
  }
}
