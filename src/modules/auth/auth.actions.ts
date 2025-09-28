import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '../zesty/user/user.entity';
import { CreateUserInput } from '../zesty/user/user.inputs';

@Injectable()
export class AuthActions {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
  ) {}

  async saveNewUserToDb(createUserInput: CreateUserInput): Promise<User> {
    try {
      const user = await this.userModel.create({
        ...createUserInput,
        created: new Date(),
        updated: new Date(),
      });

      return user;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: 'Unable to create the user record',
          name: 'saveNewUserToDb',
          originalError: error,
          params: createUserInput,
        },
        'saveNewUserToDb',
      );
    }
  }
}
