import { Resolver, Query, Args } from '@nestjs/graphql';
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
}
