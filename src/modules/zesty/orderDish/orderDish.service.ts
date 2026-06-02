import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { OrderDishStatus, OrderStatus, TableSection } from '../../../basics/enums/common.enums';
import { Dish } from '../dish/dish.entity';
import { Order } from '../order/order.entity';
import { OrderService } from '../order/order.service';
import { StockService } from '../stock/stock.service';
import { OrderDishActions } from './orderDish.actions';
import { OrderDish } from './orderDish.entity';
import { CreateOrderDishInput, UpdateOrderDishInput } from './orderDish.inputs';

@Injectable()
export class OrderDishService {
  constructor(
    private readonly actions: OrderDishActions,
    private readonly stockService: StockService,
    @Inject(forwardRef(() => OrderService))
    private readonly orderService: OrderService,
  ) {}

  async create(createOrderDishInput: CreateOrderDishInput): Promise<OrderDish> {
    const createdOrderDish = await this.actions.saveNewOrderDishToDb(createOrderDishInput);
    return createdOrderDish;
  }

  async findAll(): Promise<OrderDish[]> {
    const allOrderDishes = await this.actions.findAllOrderDishes();
    return allOrderDishes;
  }

  async findByOrderIds(orderIds: string[]): Promise<OrderDish[]> {
    return this.actions.findOrderDishesByOrderIds(orderIds);
  }

  async findOne(id: string): Promise<OrderDish> {
    const orderDish = await this.actions.findOrderDishById(id);
    return orderDish;
  }

  async update(id: string, updateOrderDishInput: UpdateOrderDishInput): Promise<OrderDish> {
    const updatedOrderDish = await this.actions.updateOrderDishById(id, updateOrderDishInput);
    return updatedOrderDish;
  }

  async remove(id: string): Promise<OrderDish> {
    const removedOrderDish = await this.actions.removeOrderDishById(id);
    return removedOrderDish;
  }

  async findKitchenOrderDishes(
    statuses?: OrderDishStatus[],
    section?: TableSection,
  ): Promise<OrderDish[]> {
    const effectiveStatuses = statuses && statuses.length > 0
      ? statuses
      : [OrderDishStatus.PENDING, OrderDishStatus.COOKING, OrderDishStatus.READY];

    return this.actions.findKitchenOrderDishes(effectiveStatuses, section);
  }

  async findBarOrderDishes(
    statuses?: OrderDishStatus[],
    section?: TableSection,
  ): Promise<OrderDish[]> {
    const effectiveStatuses = statuses && statuses.length > 0
      ? statuses
      : [OrderDishStatus.PENDING, OrderDishStatus.COOKING, OrderDishStatus.READY];

    return this.actions.findBarOrderDishes(effectiveStatuses, section);
  }

  async updateStatus(id: string, status: OrderDishStatus): Promise<OrderDish> {
    const orderDish = await this.actions.findOrderDishById(id);

    if (status === OrderDishStatus.READY && orderDish.status !== OrderDishStatus.READY) {
      const dish = orderDish.dish as unknown as Dish;
      const dishId = dish?._id?.toString() || (orderDish.dish as unknown as string);
      const quantity = orderDish.quantity || 1;

      await this.stockService.deductItemsForDish(dishId, quantity);
    }

    const updatedOrderDish = await this.actions.updateOrderDishStatus(id, status);

    if (status === OrderDishStatus.SERVED) {
      const order = orderDish.order as unknown as Order;
      const orderId = order?._id?.toString() || (orderDish.order as unknown as string);
      if (orderId) {
        await this.checkAndCompleteOrderById(orderId);
      }
    }

    return updatedOrderDish;
  }

  async bulkUpdateStatus(ids: string[], status: OrderDishStatus): Promise<OrderDish[]> {
    if (status === OrderDishStatus.READY) {
      const orderDishesToUpdate = await Promise.all(
        ids.map((id) => this.actions.findOrderDishById(id)),
      );

      await Promise.all(
        orderDishesToUpdate
          .filter((od) => od.status !== OrderDishStatus.READY)
          .map((od) => {
            const dish = od.dish as unknown as Dish;
            const dishId = dish?._id?.toString() || (od.dish as unknown as string);
            const quantity = od.quantity || 1;
            return this.stockService.deductItemsForDish(dishId, quantity);
          }),
      );
    }

    const updatedOrderDishes = await this.actions.bulkUpdateOrderDishesStatus(ids, status);

    if (status === OrderDishStatus.SERVED) {
      const orderIds = [...new Set(
        updatedOrderDishes.map((od) => {
          const order = od.order as unknown as Order;
          return order?._id?.toString() || (od.order as unknown as string);
        }).filter(Boolean),
      )];

      await Promise.all(orderIds.map((orderId) => this.checkAndCompleteOrderById(orderId)));
    }

    return updatedOrderDishes;
  }

  private async checkAndCompleteOrderById(orderId: string): Promise<void> {
    const allOrderDishes = await this.actions.findOrderDishesByOrderIds([orderId]);
    const allServed = allOrderDishes.every((od) => od.status === OrderDishStatus.SERVED);

    if (allServed && allOrderDishes.length > 0) {
      await this.orderService.update(orderId, { status: OrderStatus.COMPLETED });
    }
  }
}
