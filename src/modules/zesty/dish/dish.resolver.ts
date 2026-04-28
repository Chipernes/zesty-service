import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Dish } from './dish.entity';
import { CreateDishInput, UpdateDishInput } from './dish.inputs';
import { DishService } from './dish.service';

@Resolver(() => Dish)
export class DishResolver {
  constructor(private readonly dishService: DishService) {}

  @Mutation(() => Dish)
  createDish(
    @Args('createDishInput') createDishInput: CreateDishInput,
  ): Promise<Dish> {
    return this.dishService.create(createDishInput);
  }

  @Query(() => [Dish])
  findAllDishes(): Promise<Dish[]> {
    return this.dishService.findAll();
  }

  @Query(() => Dish)
  findOneDish(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Dish> {
    return this.dishService.findOne(id);
  }

  @Mutation(() => Dish)
  updateDish(
    @Args('id', { type: () => String }) id: string,
      @Args('updateDishInput') updateDishInput: UpdateDishInput,
  ): Promise<Dish> {
    return this.dishService.update(id, updateDishInput);
  }

  @Mutation(() => Dish)
  removeDish(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Dish> {
    return this.dishService.remove(id);
  }

  @Mutation(() => Dish)
  likeDish(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Dish> {
    return this.dishService.incrementLikes(id);
  }
}
