import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Order } from './order.entity';
import { CreateOrderInput, UpdateOrderInput } from './order.inputs';
import { OrderService } from './order.service';

@Resolver(() => Order)
export class OrderResolver {
  constructor(private readonly orderService: OrderService) {}

  @Mutation(() => Order)
  createOrder(
    @Args('createOrderInput') createOrderInput: CreateOrderInput,
  ): Promise<Order> {
    return this.orderService.create(createOrderInput);
  }

  @Query(() => [Order])
  findAllOrders(): Promise<Order[]> {
    return this.orderService.findAll();
  }

  @Query(() => Order)
  findOneOrder(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Order> {
    return this.orderService.findOne(id);
  }

  @Mutation(() => Order)
  updateOrder(
    @Args('id', { type: () => String }) id: string,
      @Args('updateOrderInput') updateOrderInput: UpdateOrderInput,
  ): Promise<Order> {
    return this.orderService.update(id, updateOrderInput);
  }

  @Mutation(() => Order)
  removeOrder(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Order> {
    return this.orderService.remove(id);
  }
}
