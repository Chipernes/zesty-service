import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { StockService, DishAvailability } from './stock.service';

@Resolver()
export class StockResolver {
  constructor(private readonly stockService: StockService) {}

  @Query(() => DishAvailability)
  checkDishAvailability(
    @Args('dishId', { type: () => String }) dishId: string,
  ): Promise<DishAvailability> {
    return this.stockService.checkDishAvailability(dishId);
  }

  @Query(() => [DishAvailability])
  checkMultipleDishesAvailability(
    @Args('dishIds', { type: () => [String] }) dishIds: string[],
  ): Promise<DishAvailability[]> {
    return this.stockService.checkMultipleDishesAvailability(dishIds);
  }

  @Mutation(() => Boolean)
  async deductItemsForDish(
    @Args('dishId', { type: () => String }) dishId: string,
      @Args('quantity', { type: () => Number, nullable: true }) quantity?: number,
  ): Promise<boolean> {
    await this.stockService.deductItemsForDish(dishId, quantity);
    return true;
  }
}
