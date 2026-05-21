import { Injectable } from '@nestjs/common';
import { OrderDishStatus, TableSection } from '../../../basics/enums/common.enums';
import { Dish } from '../dish/dish.entity';
import { StockService } from '../stock/stock.service';
import { OrderDishActions } from './orderDish.actions';
import { OrderDish } from './orderDish.entity';
import { CreateOrderDishInput, UpdateOrderDishInput } from './orderDish.inputs';

@Injectable()
export class OrderDishService {
  constructor(
    private readonly actions: OrderDishActions,
    private readonly stockService: StockService,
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

    // Deduct ingredients when dish becomes ready
    if (status === OrderDishStatus.READY && orderDish.status !== OrderDishStatus.READY) {
      const dish = orderDish.dish as unknown as Dish;
      const dishId = dish?._id?.toString() || (orderDish.dish as unknown as string);
      const quantity = orderDish.quantity || 1;

      await this.stockService.deductItemsForDish(dishId, quantity);
    }

    const updatedOrderDish = await this.actions.updateOrderDishStatus(id, status);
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
    return updatedOrderDishes;
  }
}
