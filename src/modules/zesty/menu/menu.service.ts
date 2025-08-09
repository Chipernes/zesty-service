import { Injectable } from '@nestjs/common';
import { MenuActions } from './menu.actions';
import { Menu } from './menu.entity';
import { CreateMenuInput, UpdateMenuInput } from './menu.inputs';

@Injectable()
export class MenuService {
  constructor(
    private readonly actions: MenuActions,
  ) {}

  async create(createMenuInput: CreateMenuInput): Promise<Menu> {
    const createdMenu = await this.actions.saveNewMenuToDb(createMenuInput);
    return createdMenu;
  }

  async findAll(): Promise<Menu[]> {
    const allMenus = await this.actions.findAllMenus();
    return allMenus;
  }

  async findOne(id: string): Promise<Menu> {
    const menu = await this.actions.findMenuById(id);
    return menu;
  }

  async update(id: string, updateMenuInput: UpdateMenuInput): Promise<Menu> {
    const menu = await this.actions.updateMenuById(id, updateMenuInput);
    return menu;
  }

  async remove(id: string): Promise<Menu> {
    const menu = await this.actions.removeMenuById(id);
    return menu;
  }
}
