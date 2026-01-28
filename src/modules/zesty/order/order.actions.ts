import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { OrderDish } from '../orderDish/orderDish.entity';
import { Order } from './order.entity';
import { CreateOrderInput, UpdateOrderInput } from './order.inputs';

@Injectable()
export class OrderActions {
  constructor(
    @InjectModel(Order.name)
    private readonly orderModel: Model<Order>,
    @InjectModel(OrderDish.name)
    private readonly orderDishModel: Model<OrderDish>,
  ) {}

  async saveNewOrderToDb(createOrderInput: CreateOrderInput): Promise<Order> {
    try {
      const order = await this.orderModel.create({
        ...createOrderInput,
        created: new Date(),
        updated: new Date(),
      });

      return order;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: 'Unable to create the order record',
          name: 'saveNewOrderToDb',
          originalError: error,
          params: createOrderInput,
        },
        'saveNewOrderToDb',
      );
    }
  }

  async findAllOrders(): Promise<Order[]> {
    const orders = await this.orderModel
      .find()
      .populate('staff', '_id firstName lastName role')
      .populate('table', '_id number name seats status')
      .lean()
      .exec();

    if (!orders || orders.length === 0) {
      throw new NotFoundException(
        {
          code: 204,
          message: 'Unable to find any order records',
          name: 'findAllOrders',
        },
        'findAllOrders',
      );
    }

    return orders;
  }

  async findOrderById(id: string): Promise<Order> {
    const order = await this.orderModel
      .findOne(
        { _id: id },
      ).exec();

    if (!order) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any order by id: ${id}`,
          name: 'findOrderById',
          params: id,
        },
        'findOrderById',
      );
    }

    return order;
  }

  async updateOrderById(id: string, updateOrderInput: UpdateOrderInput): Promise<Order> {
    try {
      const updatedOrder = await this.orderModel.findOneAndUpdate(
        { _id: id },
        {
          ...updateOrderInput,
          updated: new Date(),
        },
        { new: true },
      )
        .populate('staff', '_id firstName lastName role')
        .populate('table', '_id number name seats status')
        .exec();

      if (!updatedOrder) {
        throw new NotFoundException(
          {
            code: 204,
            message: `Unable to find any order by id: ${id}`,
            name: 'updateOrderById',
            params: id,
          },
          'updateOrderById',
        );
      }

      const orderDishes = await this.orderDishModel
        .find({ order: id })
        .select('price quantity')
        .lean()
        .exec();

      const totalPrice = orderDishes.reduce((sum, dish) => {
        const price = Number(dish.price) || 0;
        const quantity = Number(dish.quantity) || 1;
        return sum + price * quantity;
      }, 0);

      updatedOrder.totalPrice = totalPrice;
      await updatedOrder.save();

      return updatedOrder;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: `Cannot find and update the order by id: ${id}`,
          name: 'updateOrderById',
          params: { id, updateOrderInput, error: error.message },
        },
        'updateOrderById',
      );
    }
  }

  async removeOrderById(id: string): Promise<Order> {
    const deletedOrder = await this.orderModel
      .findOneAndDelete(
        { _id: id },
      ).exec();

    if (!deletedOrder) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any order by id: ${id}`,
          name: 'removeOrderById',
          params: id,
        },
        'removeOrderById',
      );
    }

    return deletedOrder;
  }
}
