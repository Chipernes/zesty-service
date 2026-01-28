import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { OrderDish } from './orderDish.entity';
import { CreateOrderDishInput, UpdateOrderDishInput } from './orderDish.inputs';

@Injectable()
export class OrderDishActions {
  constructor(
    @InjectModel(OrderDish.name)
    private readonly orderDishModel: Model<OrderDish>,
  ) {}

  async saveNewOrderDishToDb(createOrderDishInput: CreateOrderDishInput): Promise<OrderDish> {
    try {
      const orderDish = await this.orderDishModel.create({
        ...createOrderDishInput,
        created: new Date(),
        updated: new Date(),
      });

      return orderDish;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: 'Unable to create the orderDish record',
          name: 'saveNewOrderDishToDb',
          originalError: error,
          params: createOrderDishInput,
        },
        'saveNewOrderDishToDb',
      );
    }
  }

  async findAllOrderDishes(): Promise<OrderDish[]> {
    const orderDishes = await this.orderDishModel
      .find()
      .populate('order', '_id title totalPrice status created')
      .populate('dish', '_id title price category')
      .populate('staff', '_id firstName lastName role')
      .lean()
      .exec();

    if (!orderDishes || orderDishes.length === 0) {
      throw new NotFoundException(
        {
          code: 204,
          message: 'Unable to find any orderDish records',
          name: 'findAllOrderDishes',
        },
        'findAllOrderDishes',
      );
    }

    return orderDishes;
  }

  async findOrderDishById(id: string): Promise<OrderDish> {
    const orderDish = await this.orderDishModel
      .findOne({ _id: id })
      .populate('order', '_id title totalPrice status created')
      .populate('dish', '_id name price category')
      .populate('staff', '_id name role')
      .lean()
      .exec();

    if (!orderDish) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any orderDish by id: ${id}`,
          name: 'findOrderDishById',
          params: id,
        },
        'findOrderDishById',
      );
    }

    return orderDish;
  }

  async updateOrderDishById(
    id: string,
    updateOrderDishInput: UpdateOrderDishInput,
  ): Promise<OrderDish> {
    try {
      const updatedOrderDish = await this.orderDishModel
        .findOneAndUpdate(
          { _id: id },
          { ...updateOrderDishInput, updated: new Date() },
          { new: true },
        )
        .exec();

      if (!updatedOrderDish) {
        throw new NotFoundException(
          {
            code: 204,
            message: `Unable to find any orderDish by id: ${id}`,
            name: 'updateOrderDishById',
            params: id,
          },
          'updateOrderDishById',
        );
      }

      return updatedOrderDish;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: `Cannot find and update the orderDish by id: ${id}`,
          name: 'updateOrderDishById',
          params: { id, updateOrderDishInput },
        },
        'updateOrderDishById',
      );
    }
  }

  async removeOrderDishById(id: string): Promise<OrderDish> {
    const deletedOrderDish = await this.orderDishModel
      .findOneAndDelete({ _id: id })
      .exec();

    if (!deletedOrderDish) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any orderDish by id: ${id}`,
          name: 'removeOrderDishById',
          params: id,
        },
        'removeOrderDishById',
      );
    }

    return deletedOrderDish;
  }
}
