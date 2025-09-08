import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { OrderDish } from './orderDish.entity';
import { CreateOrderDishInput, UpdateOrderDishInput } from './orderDish.inputs';
import { OrderDishService } from './orderDish.service';

@Resolver(() => OrderDish)
export class OrderDishResolver {
  constructor(private readonly orderDishService: OrderDishService) {}

  @Mutation(() => OrderDish)
  createOrderDish(
    @Args('createOrderDishInput') createOrderDishInput: CreateOrderDishInput,
  ): Promise<OrderDish> {
    return this.orderDishService.create(createOrderDishInput);
  }

  @Query(() => [OrderDish])
  findAllOrderDishes(): Promise<OrderDish[]> {
    return this.orderDishService.findAll();
  }

  @Query(() => OrderDish)
  findOneOrderDish(
    @Args('id', { type: () => String }) id: string,
  ): Promise<OrderDish> {
    return this.orderDishService.findOne(id);
  }

  @Mutation(() => OrderDish)
  updateOrderDish(
    @Args('id', { type: () => String }) id: string,
      @Args('updateOrderDishInput') updateOrderDishInput: UpdateOrderDishInput,
  ): Promise<OrderDish> {
    return this.orderDishService.update(id, updateOrderDishInput);
  }

  @Mutation(() => OrderDish)
  removeOrderDish(
    @Args('id', { type: () => String }) id: string,
  ): Promise<OrderDish> {
    return this.orderDishService.remove(id);
  }
}
