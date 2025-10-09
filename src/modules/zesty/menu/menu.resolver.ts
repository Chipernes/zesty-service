import { UseGuards } from '@nestjs/common';
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { GqlJwtGuard } from '../../auth/guards/gql-jwt-quard/gql-jwt.guard';
import { RolesGuard } from '../../auth/guards/roles/roles.guard';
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

  // @Roles(UserRole.ADMINISTRATION, UserRole.ADMIN)
  @UseGuards(RolesGuard)
  @UseGuards(GqlJwtGuard)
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
