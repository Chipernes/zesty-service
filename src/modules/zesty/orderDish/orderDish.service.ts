import { Injectable } from '@nestjs/common';
import { OrderDishActions } from './orderDish.actions';
import { OrderDish } from './orderDish.entity';
import { CreateOrderDishInput, UpdateOrderDishInput } from './orderDish.inputs';

@Injectable()
export class OrderDishService {
  constructor(
    private readonly actions: OrderDishActions,
  ) {}

  async create(createOrderDishInput: CreateOrderDishInput): Promise<OrderDish> {
    const createdOrderDish = await this.actions.saveNewOrderDishToDb(createOrderDishInput);
    return createdOrderDish;
  }

  async findAll(): Promise<OrderDish[]> {
    const allOrderDishes = await this.actions.findAllOrderDishes();
    return allOrderDishes;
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
}
