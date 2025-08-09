import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Menu } from './menu.entity';
import { CreateMenuInput, UpdateMenuInput } from './menu.inputs';
import { MenuService } from './menu.service';

@Resolver(() => Menu)
export class MenuResolver {
  constructor(private readonly menuService: MenuService) {}

  @Mutation(() => Menu)
  createMenu(
    @Args('createMenuInput') createMenuInput: CreateMenuInput,
  ): Promise<Menu> {
    return this.menuService.create(createMenuInput);
  }

  @Query(() => [Menu])
  findAllMenus(): Promise<Menu[]> {
    return this.menuService.findAll();
  }

  @Query(() => Menu)
  findOneMenu(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Menu> {
    return this.menuService.findOne(id);
  }

  @Mutation(() => Menu)
  updateMenu(
    @Args('id', { type: () => String }) id: string,
      @Args('updateMenuInput') updateMenuInput: UpdateMenuInput,
  ): Promise<Menu> {
    return this.menuService.update(id, updateMenuInput);
  }

  @Mutation(() => Menu)
  removeMenu(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Menu> {
    return this.menuService.remove(id);
  }
}
