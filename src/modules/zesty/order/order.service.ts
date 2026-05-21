import { Injectable } from '@nestjs/common';
import { IncomeCategory, OrderStatus } from '../../../basics/enums/common.enums';
import { PaginationInput } from '../../../basics/types/pagination.types';
import { IncomeActions } from '../income/income.actions';
import { TableActions } from '../table/table.actions';
import { OrderActions } from './order.actions';
import { Order } from './order.entity';
import { CreateOrderInput, OrderFilterInput, UpdateOrderInput } from './order.inputs';
import { PaginatedOrderResponse } from './order.pagination';

@Injectable()
export class OrderService {
  constructor(
    private readonly actions: OrderActions,
    private readonly incomeActions: IncomeActions,
    private readonly tableActions: TableActions,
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
    const currentOrder = await this.actions.findOrderById(id);
    const wasCompleted = currentOrder.status === OrderStatus.COMPLETED;

    const order = await this.actions.updateOrderById(id, updateOrderInput);

    const isNowCompleted = updateOrderInput.status === OrderStatus.COMPLETED;
    if (!wasCompleted && isNowCompleted) {
      let tableName = '';
      try {
        const tableId = typeof order.table === 'string' ? order.table : (order.table as { _id: string })?._id;
        if (tableId) {
          const table = await this.tableActions.findTableById(tableId.toString());
          tableName = table?.name || '';
        }
      } catch { /* ignore */ }

      try {
        await this.incomeActions.saveNewIncomeToDb({
          category: IncomeCategory.SALES,
          amount: order.totalPrice || 0,
          description: tableName ? `Замовлення - ${tableName}` : 'Замовлення',
          date: new Date(),
          source: tableName || undefined,
          referenceNumber: order._id?.toString(),
        });
      } catch { /* ignore */ }
    }

    return order;
  }

  async remove(id: string): Promise<Order> {
    const order = await this.actions.removeOrderById(id);
    return order;
  }
}
