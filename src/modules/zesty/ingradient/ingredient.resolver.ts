import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Ingredient } from './ingredient.entity';
import { CreateIngredientInput, UpdateIngredientInput } from './ingredient.inputs';
import { IngredientService } from './ingredient.service';

@Resolver(() => Ingredient)
export class IngredientResolver {
  constructor(private readonly ingredientService: IngredientService) {}

  @Mutation(() => Ingredient)
  createIngredient(
    @Args('createIngredientInput') createIngredientInput: CreateIngredientInput,
  ): Promise<Ingredient> {
    return this.ingredientService.create(createIngredientInput);
  }

  @Query(() => [Ingredient])
  findAllIngredients(): Promise<Ingredient[]> {
    return this.ingredientService.findAll();
  }

  @Query(() => Ingredient)
  findOneIngredient(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Ingredient> {
    return this.ingredientService.findOne(id);
  }

  @Mutation(() => Ingredient)
  updateIngredient(
    @Args('id', { type: () => String }) id: string,
      @Args('updateIngredientInput') updateIngredientInput: UpdateIngredientInput,
  ): Promise<Ingredient> {
    return this.ingredientService.update(id, updateIngredientInput);
  }

  @Mutation(() => Ingredient)
  removeIngredient(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Ingredient> {
    return this.ingredientService.remove(id);
  }
}
