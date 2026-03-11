import { Injectable } from '@nestjs/common';
import { PaginationInput } from '../../../basics/types/pagination.types';
import { OrderActions } from './order.actions';
import { Order } from './order.entity';
import { CreateOrderInput, OrderFilterInput, UpdateOrderInput } from './order.inputs';
import { PaginatedOrderResponse } from './order.pagination';

@Injectable()
export class OrderService {
  constructor(
    private readonly actions: OrderActions,
  ) {}

  async create(createOrderInput: CreateOrderInput): Promise<Order> {
    const createdOrder = await this.actions.saveNewOrderToDb(createOrderInput);
    return createdOrder;
  }

  async findAll(): Promise<Order[]> {
    const allOrders = await this.actions.findAllOrders();
    return allOrders;
  }

  async findAllPaginated(
    filter?: OrderFilterInput,
    pagination?: PaginationInput,
  ): Promise<PaginatedOrderResponse> {
    return this.actions.findAllOrdersPaginated(filter, pagination);
  }

  async findOne(id: string): Promise<Order> {
    const order = await this.actions.findOrderById(id);
    return order;
  }

  async update(id: string, updateOrderInput: UpdateOrderInput): Promise<Order> {
    const order = await this.actions.updateOrderById(id, updateOrderInput);
    return order;
  }

  async remove(id: string): Promise<Order> {
    const order = await this.actions.removeOrderById(id);
    return order;
  }
}
