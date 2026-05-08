import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { DishAvailability } from '../stock/stock.service';
import { DishIngredient } from './dishIngredient.entity';
import { CreateDishIngredientInput, UpdateDishIngredientInput, SetDishIngredientsInput } from './dishIngredient.inputs';
import { DishIngredientService } from './dishIngredient.service';

@Resolver(() => DishIngredient)
export class DishIngredientResolver {
  constructor(private readonly dishIngredientService: DishIngredientService) {}

  @Mutation(() => DishIngredient)
  createDishIngredient(
    @Args('createDishIngredientInput') createDishIngredientInput: CreateDishIngredientInput,
  ): Promise<DishIngredient> {
    return this.dishIngredientService.create(createDishIngredientInput);
  }

  @Query(() => [DishIngredient])
  findAllDishIngredients(): Promise<DishIngredient[]> {
    return this.dishIngredientService.findAll();
  }

  @Query(() => DishIngredient)
  findOneDishIngredient(
    @Args('id', { type: () => String }) id: string,
  ): Promise<DishIngredient> {
    return this.dishIngredientService.findOne(id);
  }

  @Query(() => [DishIngredient])
  findDishIngredientsByDishId(
    @Args('dishId', { type: () => String }) dishId: string,
  ): Promise<DishIngredient[]> {
    return this.dishIngredientService.findByDishId(dishId);
  }

  @Query(() => DishAvailability)
  async checkDishAvailability(
    @Args('dishId', { type: () => String }) dishId: string,
      @Args('quantity', { type: () => Number, defaultValue: 1 }) quantity: number,
  ): Promise<DishAvailability> {
    return this.dishIngredientService.checkAvailability(dishId, quantity);
  }

  @Mutation(() => DishIngredient)
  updateDishIngredient(
    @Args('id', { type: () => String }) id: string,
      @Args('updateDishIngredientInput') updateDishIngredientInput: UpdateDishIngredientInput,
  ): Promise<DishIngredient> {
    return this.dishIngredientService.update(id, updateDishIngredientInput);
  }

  @Mutation(() => DishIngredient)
  removeDishIngredient(
    @Args('id', { type: () => String }) id: string,
  ): Promise<DishIngredient> {
    return this.dishIngredientService.remove(id);
  }

  @Mutation(() => [DishIngredient])
  setDishIngredients(
    @Args('input') input: SetDishIngredientsInput,
  ): Promise<DishIngredient[]> {
    return this.dishIngredientService.setDishIngredients(input.dishId, input.ingredients);
  }
}
