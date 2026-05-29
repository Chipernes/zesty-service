import { UseGuards } from '@nestjs/common';
import { Resolver, Query, Mutation, Args, Float } from '@nestjs/graphql';
import { UserRole } from '../../../basics/enums/common.enums';
import { IpRestricted } from '../../auth/decorators/ip-restricted.decorator';
import { Roles } from '../../auth/decorators/roles.decorator';
import { GqlJwtGuard } from '../../auth/guards/gql-jwt-quard/gql-jwt.guard';
import { RolesGuard } from '../../auth/guards/roles/roles.guard';
import { Ingredient } from './ingredient.entity';
import { CreateIngredientInput, UpdateIngredientInput } from './ingredient.inputs';
import { IngredientService } from './ingredient.service';

@Resolver(() => Ingredient)
@UseGuards(GqlJwtGuard, RolesGuard)
@IpRestricted()
export class IngredientResolver {
  constructor(private readonly ingredientService: IngredientService) {}

  @Mutation(() => Ingredient)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  createIngredient(
    @Args('createIngredientInput') createIngredientInput: CreateIngredientInput,
  ): Promise<Ingredient> {
    return this.ingredientService.create(createIngredientInput);
  }

  @Query(() => [Ingredient])
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.COOK, UserRole.BAR, UserRole.SERVICE)
  findAllIngredients(): Promise<Ingredient[]> {
    return this.ingredientService.findAll();
  }

  @Query(() => Ingredient)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.COOK, UserRole.BAR, UserRole.SERVICE)
  findOneIngredient(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Ingredient> {
    return this.ingredientService.findOne(id);
  }

  @Mutation(() => Ingredient)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  updateIngredient(
    @Args('id', { type: () => String }) id: string,
      @Args('updateIngredientInput') updateIngredientInput: UpdateIngredientInput,
  ): Promise<Ingredient> {
    return this.ingredientService.update(id, updateIngredientInput);
  }

  @Mutation(() => Ingredient)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  removeIngredient(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Ingredient> {
    return this.ingredientService.remove(id);
  }

  @Query(() => [Ingredient])
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.COOK, UserRole.BAR, UserRole.SERVICE)
  findLowStockIngredients(): Promise<Ingredient[]> {
    return this.ingredientService.findLowStock();
  }

  @Mutation(() => Ingredient)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  updateIngredientStock(
    @Args('id', { type: () => String }) id: string,
      @Args('quantity', { type: () => Float }) quantity: number,
  ): Promise<Ingredient> {
    return this.ingredientService.updateStock(id, quantity);
  }
}
