import { UseGuards } from '@nestjs/common';
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UserRole } from '../../../basics/enums/common.enums';
import { PaginationInput } from '../../../basics/types/pagination.types';
import { IpRestricted } from '../../auth/decorators/ip-restricted.decorator';
import { Roles } from '../../auth/decorators/roles.decorator';
import { GqlJwtGuard } from '../../auth/guards/gql-jwt-quard/gql-jwt.guard';
import { RolesGuard } from '../../auth/guards/roles/roles.guard';
import { Order } from './order.entity';
import { CreateOrderInput, OrderFilterInput, UpdateOrderInput } from './order.inputs';
import { PaginatedOrderResponse } from './order.pagination';
import { OrderService } from './order.service';

@Resolver(() => Order)
@UseGuards(GqlJwtGuard, RolesGuard)
@IpRestricted()
export class OrderResolver {
  constructor(private readonly orderService: OrderService) {}

  @Mutation(() => Order)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.SERVICE)
  createOrder(
    @Args('createOrderInput') createOrderInput: CreateOrderInput,
  ): Promise<Order> {
    return this.orderService.create(createOrderInput);
  }

  @Query(() => [Order])
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.SERVICE, UserRole.COOK, UserRole.BAR)
  findAllOrders(): Promise<Order[]> {
    return this.orderService.findAll();
  }

  @Query(() => PaginatedOrderResponse)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.SERVICE, UserRole.COOK, UserRole.BAR)
  findAllOrdersPaginated(
    @Args('filter', { type: () => OrderFilterInput, nullable: true }) filter?: OrderFilterInput,
      @Args('pagination', { type: () => PaginationInput, nullable: true }) pagination?: PaginationInput,
  ): Promise<PaginatedOrderResponse> {
    return this.orderService.findAllPaginated(filter, pagination);
  }

  @Query(() => Order)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.SERVICE, UserRole.COOK, UserRole.BAR)
  findOneOrder(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Order> {
    return this.orderService.findOne(id);
  }

  @Mutation(() => Order)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.SERVICE)
  updateOrder(
    @Args('id', { type: () => String }) id: string,
      @Args('updateOrderInput') updateOrderInput: UpdateOrderInput,
  ): Promise<Order> {
    return this.orderService.update(id, updateOrderInput);
  }

  @Mutation(() => Order)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  removeOrder(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Order> {
    return this.orderService.remove(id);
  }
}
