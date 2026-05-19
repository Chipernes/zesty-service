import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { OrderStatus } from '../../../basics/enums/common.enums';
import { createPaginationMeta, PaginationInput } from '../../../basics/types/pagination.types';
import { OrderDish } from '../orderDish/orderDish.entity';
import { Order } from './order.entity';
import { CreateOrderInput, OrderFilterInput, UpdateOrderInput } from './order.inputs';
import { PaginatedOrderResponse } from './order.pagination';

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
      const updateData: Record<string, unknown> = {
        ...updateOrderInput,
        updated: new Date(),
      };

      if (updateOrderInput.status === OrderStatus.COMPLETED) {
        updateData.completed = new Date();
      }

      const updatedOrder = await this.orderModel.findOneAndUpdate(
        { _id: id },
        updateData,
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

  async findAllOrdersPaginated(
    filter?: OrderFilterInput,
    pagination?: PaginationInput,
  ): Promise<PaginatedOrderResponse> {
    const page = pagination?.page ?? 1;
    const limit = pagination?.limit ?? 20;
    const skip = (page - 1) * limit;

    const query: Record<string, unknown> = {};

    if (filter?.statuses && filter.statuses.length > 0) {
      query.status = { $in: filter.statuses };
    }

    if (filter?.excludeStatuses && filter.excludeStatuses.length > 0) {
      query.status = { ...query.status as object, $nin: filter.excludeStatuses };
    }

    const [items, total] = await Promise.all([
      this.orderModel
        .find(query)
        .populate('staff', '_id firstName lastName role')
        .populate('table', '_id number name seats status section')
        .sort({ created: -1 })
        .skip(skip)
        .limit(limit)
        .lean()
        .exec(),
      this.orderModel.countDocuments(query),
    ]);

    return {
      items: items as Order[],
      meta: createPaginationMeta(total, page, limit),
    };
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
