import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { DishIngredient } from './dishIngredient.entity';
import { CreateDishIngredientInput, UpdateDishIngredientInput } from './dishIngredient.inputs';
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
}
