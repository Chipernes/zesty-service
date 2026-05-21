import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { OrderDishStatus, TableSection } from '../../../basics/enums/common.enums';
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

  @Query(() => [OrderDish])
  findOrderDishesByOrderIds(
    @Args('orderIds', { type: () => [String] }) orderIds: string[],
  ): Promise<OrderDish[]> {
    return this.orderDishService.findByOrderIds(orderIds);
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

  @Query(() => [OrderDish])
  kitchenOrderDishes(
    @Args('statuses', {
      type: () => [OrderDishStatus],
      nullable: true,
    }) statuses?: OrderDishStatus[],
      @Args('section', {
        type: () => TableSection,
        nullable: true,
      }) section?: TableSection,
  ): Promise<OrderDish[]> {
    return this.orderDishService.findKitchenOrderDishes(statuses, section);
  }

  @Query(() => [OrderDish])
  barOrderDishes(
    @Args('statuses', {
      type: () => [OrderDishStatus],
      nullable: true,
    }) statuses?: OrderDishStatus[],
      @Args('section', {
        type: () => TableSection,
        nullable: true,
      }) section?: TableSection,
  ): Promise<OrderDish[]> {
    return this.orderDishService.findBarOrderDishes(statuses, section);
  }

  @Mutation(() => OrderDish)
  updateOrderDishStatus(
    @Args('id', { type: () => String }) id: string,
      @Args('status', { type: () => OrderDishStatus }) status: OrderDishStatus,
  ): Promise<OrderDish> {
    return this.orderDishService.updateStatus(id, status);
  }

  @Mutation(() => [OrderDish])
  bulkUpdateOrderDishesStatus(
    @Args({ name: 'ids', type: () => [String] }) ids: string[],
      @Args('status', { type: () => OrderDishStatus }) status: OrderDishStatus,
  ): Promise<OrderDish[]> {
    return this.orderDishService.bulkUpdateStatus(ids, status);
  }
}
