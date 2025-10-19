import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './user.entity';
import { CreateUserInput, UpdateUserInput } from './user.inputs';

@Injectable()
export class UserActions {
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

  async findAllUsers(): Promise<User[]> {
    const users = await this.userModel.find().exec();

    if (!users || users.length === 0) {
      throw new NotFoundException(
        {
          code: 204,
          message: 'Unable to find any user records',
          name: 'findAllUsers',
        },
        'findAllUsers',
      );
    }

    return users;
  }

  async findUserById(id: string): Promise<User> {
    const user = await this.userModel.findOne({ _id: id }).exec();

    if (!user) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any user by id: ${id}`,
          name: 'findUserById',
          params: id,
        },
        'findUserById',
      );
    }

    return user;
  }

  async findUserByLogin(login: string): Promise<User> {
    const user = await this.userModel.findOne({ login }).exec();

    if (!user) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any user by login: ${login}`,
          name: 'findUserByLogin',
          params: login,
        },
        'findUserByLogin',
      );
    }

    return user;
  }

  async findUserByEmail(email: string): Promise<User> {
    const user = await this.userModel.findOne({ email }).exec();

    if (!user) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any user by email: ${email}`,
          name: 'findUserByEmail',
          params: email,
        },
        'findUserByEmail',
      );
    }

    return user;
  }

  async findUserByLoginOrEmail(identifier: string): Promise<User> {
    const user = await this.userModel
      .findOne({
        $or: [{ login: identifier }, { email: identifier }],
      })
      .exec();

    if (!user) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any user by login or email: ${identifier}`,
          name: 'findUserByLoginOrEmail',
          params: identifier,
        },
        'findUserByLoginOrEmail',
      );
    }

    return user;
  }

  async updateUserById(
    id: string,
    updateUserInput: UpdateUserInput,
  ): Promise<User> {
    try {
      const updatedUser = await this.userModel
        .findOneAndUpdate(
          { _id: id },
          {
            ...updateUserInput,
            updated: new Date(),
          },
          { new: true },
        )
        .exec();

      if (!updatedUser) {
        throw new NotFoundException(
          {
            code: 204,
            message: `Unable to find any user by id: ${id}`,
            name: 'updateUserById',
            params: id,
          },
          'updateUserById',
        );
      }

      return updatedUser;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: `Cannot find and update the user by id: ${id}`,
          name: 'updateUserById',
          params: { id, updateUserInput },
        },
        'updateUserById',
      );
    }
  }

  async removeUserById(id: string): Promise<User> {
    const deletedUser = await this.userModel.findOneAndDelete({ _id: id }).exec();

    if (!deletedUser) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any user by id: ${id}`,
          name: 'removeUserById',
          params: id,
        },
        'removeUserById',
      );
    }

    return deletedUser;
  }
}
