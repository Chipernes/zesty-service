import { UseGuards } from '@nestjs/common';
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { OrderDishStatus, TableSection, UserRole } from '../../../basics/enums/common.enums';
import { IpRestricted } from '../../auth/decorators/ip-restricted.decorator';
import { Roles } from '../../auth/decorators/roles.decorator';
import { GqlJwtGuard } from '../../auth/guards/gql-jwt-quard/gql-jwt.guard';
import { RolesGuard } from '../../auth/guards/roles/roles.guard';
import { OrderDish } from './orderDish.entity';
import { CreateOrderDishInput, UpdateOrderDishInput } from './orderDish.inputs';
import { OrderDishService } from './orderDish.service';

@Resolver(() => OrderDish)
@UseGuards(GqlJwtGuard, RolesGuard)
@IpRestricted()
export class OrderDishResolver {
  constructor(private readonly orderDishService: OrderDishService) {}

  @Mutation(() => OrderDish)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.SERVICE)
  createOrderDish(
    @Args('createOrderDishInput') createOrderDishInput: CreateOrderDishInput,
  ): Promise<OrderDish> {
    return this.orderDishService.create(createOrderDishInput);
  }

  @Query(() => [OrderDish])
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.SERVICE, UserRole.COOK, UserRole.BAR)
  findAllOrderDishes(): Promise<OrderDish[]> {
    return this.orderDishService.findAll();
  }

  @Query(() => [OrderDish])
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.SERVICE, UserRole.COOK, UserRole.BAR)
  findOrderDishesByOrderIds(
    @Args('orderIds', { type: () => [String] }) orderIds: string[],
  ): Promise<OrderDish[]> {
    return this.orderDishService.findByOrderIds(orderIds);
  }

  @Query(() => OrderDish)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.SERVICE, UserRole.COOK, UserRole.BAR)
  findOneOrderDish(
    @Args('id', { type: () => String }) id: string,
  ): Promise<OrderDish> {
    return this.orderDishService.findOne(id);
  }

  @Mutation(() => OrderDish)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.SERVICE)
  updateOrderDish(
    @Args('id', { type: () => String }) id: string,
      @Args('updateOrderDishInput') updateOrderDishInput: UpdateOrderDishInput,
  ): Promise<OrderDish> {
    return this.orderDishService.update(id, updateOrderDishInput);
  }

  @Mutation(() => OrderDish)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  removeOrderDish(
    @Args('id', { type: () => String }) id: string,
  ): Promise<OrderDish> {
    return this.orderDishService.remove(id);
  }

  @Query(() => [OrderDish])
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.COOK)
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
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.BAR)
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
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.SERVICE, UserRole.COOK, UserRole.BAR)
  updateOrderDishStatus(
    @Args('id', { type: () => String }) id: string,
      @Args('status', { type: () => OrderDishStatus }) status: OrderDishStatus,
  ): Promise<OrderDish> {
    return this.orderDishService.updateStatus(id, status);
  }

  @Mutation(() => [OrderDish])
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.SERVICE, UserRole.COOK, UserRole.BAR)
  bulkUpdateOrderDishesStatus(
    @Args({ name: 'ids', type: () => [String] }) ids: string[],
      @Args('status', { type: () => OrderDishStatus }) status: OrderDishStatus,
  ): Promise<OrderDish[]> {
    return this.orderDishService.bulkUpdateStatus(ids, status);
  }
}
