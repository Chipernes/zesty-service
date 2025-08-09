import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Menu } from './menu.entity';
import { CreateMenuInput, UpdateMenuInput } from './menu.inputs';

@Injectable()
export class MenuActions {
  constructor(
    @InjectModel(Menu.name)
    private readonly MenuModel: Model<Menu>,
  ) {}

  async saveNewMenuToDb(createMenuInput: CreateMenuInput): Promise<Menu> {
    try {
      const menu = await this.MenuModel.create({
        ...createMenuInput,
        created: new Date(),
        updated: new Date(),
      });

      return menu;
    } catch (error) {
      /* this.sentryService.logError(
        (error as Error).message,
        error as Error,
        { extra: { error, params: { createMenuInput } } },
      ); */
      throw new InternalServerErrorException(
        {
          code: 500,
          message: 'Unable to create the menu record',
          name: 'saveNewMenuToDb',
          originalError: error,
          params: createMenuInput,
        },
        'saveNewMenuToDb',
      );
    }
  }

  async findAllMenus(): Promise<Menu[]> {
    const menus = await this.MenuModel
      .find()
      .exec();

    if (!menus || menus.length === 0) {
      throw new NotFoundException(
        {
          code: 204,
          message: 'Unable to find any menu records',
          name: 'findAllMenus',
        },
        'findAllMenus',
      );
    }

    return menus;
  }

  async findMenuById(id: string): Promise<Menu> {
    const menu = await this.MenuModel
      .findOne({ _id: id })
      .exec();

    if (!menu) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any menu by id: ${id}`,
          name: 'findMenuById',
          params: id,
        },
        'findMenuById',
      );
    }

    return menu;
  }

  async updateMenuById(id: string, updateMenuInput: UpdateMenuInput): Promise<Menu> {
    try {
      const updatedMenu = await this.MenuModel.findOneAndUpdate(
        { _id: id },
        {
          ...updateMenuInput,
          updated: new Date(),
        },
        { new: true },
      ).exec();

      if (!updatedMenu) {
        throw new NotFoundException(
          {
            code: 204,
            message: `Unable to find any menu by id: ${id}`,
            name: 'updateMenuById',
            params: id,
          },
          'updateMenuById',
        );
      }

      return updatedMenu;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: `Cannot find and update the menu by id: ${id}`,
          name: 'updateMenuById',
          params: { id, updateMenuInput },
        },
        'updateMenuById',
      );
    }
  }

  async removeMenuById(id: string): Promise<Menu> {
    const deletedMenu = await this.MenuModel.findOneAndDelete(
      { _id: id },
    ).exec();

    if (!deletedMenu) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any menu by id: ${id}`,
          name: 'removeMenuById',
          params: id,
        },
        'removeMenuById',
      );
    }

    return deletedMenu;
  }
}
