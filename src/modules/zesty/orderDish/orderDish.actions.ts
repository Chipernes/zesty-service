import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { OrderDishStatus, TableSection } from '../../../basics/enums/common.enums';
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

      const populatedOrderDish = await this.orderDishModel
        .findById(orderDish._id)
        .populate({
          path: 'order',
          select: '_id status totalPrice created paymentMethod',
          populate: [
            {
              path: 'table',
              select: '_id name number section',
            },
            {
              path: 'staff',
              select: '_id firstName lastName position status',
            },
          ],
        })
        .populate('dish', '_id title price')
        .populate('staff', '_id firstName lastName position status')
        .exec();

      return populatedOrderDish as OrderDish;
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
        .populate('order', '_id status totalPrice created')
        .populate('dish', '_id title price')
        .populate('staff', '_id firstName lastName position status')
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

  async findKitchenOrderDishes(
    statuses: OrderDishStatus[],
    section?: TableSection,
  ): Promise<OrderDish[]> {
    const effectiveStatuses = statuses && statuses.length > 0
      ? statuses
      : [OrderDishStatus.PENDING, OrderDishStatus.COOKING, OrderDishStatus.READY];

    const orderDishes = await this.orderDishModel
      .find({
        status: { $in: effectiveStatuses },
        order: { $ne: null },
      })
      .populate({
        path: 'order',
        select: '_id status totalPrice created paymentMethod',
        populate: [
          {
            path: 'table',
            select: '_id name number section',
          },
          {
            path: 'staff',
            select: '_id firstName lastName position status',
          },
        ],
      })
      .populate({
        path: 'dish',
        select: '_id title price menu',
        populate: {
          path: 'menu',
          select: '_id title type',
        },
      })
      .populate('staff', '_id firstName lastName position status')
      .lean()
      .exec();

    const validOrderDishes = orderDishes.filter((od) => od.order !== null);

    const nonDrinkDishes = validOrderDishes.filter((orderDish) => {
      const dish = orderDish.dish as { menu?: { type?: string } } | undefined;
      return dish?.menu?.type !== 'drinks';
    });

    if (section) {
      return nonDrinkDishes.filter((orderDish) => {
        const order = orderDish.order as { table?: { section?: string } } | undefined;
        return order?.table?.section === section;
      });
    }

    return nonDrinkDishes;
  }

  async findBarOrderDishes(
    statuses: OrderDishStatus[],
    section?: TableSection,
  ): Promise<OrderDish[]> {
    const effectiveStatuses = statuses && statuses.length > 0
      ? statuses
      : [OrderDishStatus.PENDING, OrderDishStatus.COOKING, OrderDishStatus.READY];

    const orderDishes = await this.orderDishModel
      .find({
        status: { $in: effectiveStatuses },
        order: { $ne: null },
      })
      .populate({
        path: 'order',
        select: '_id status totalPrice created paymentMethod',
        populate: [
          {
            path: 'table',
            select: '_id name number section',
          },
          {
            path: 'staff',
            select: '_id firstName lastName position status',
          },
        ],
      })
      .populate({
        path: 'dish',
        select: '_id title price menu',
        populate: {
          path: 'menu',
          select: '_id title type',
        },
      })
      .populate('staff', '_id firstName lastName position status')
      .lean()
      .exec();

    const validOrderDishes = orderDishes.filter((od) => od.order !== null);

    const drinkDishes = validOrderDishes.filter((orderDish) => {
      const dish = orderDish.dish as { menu?: { type?: string } } | undefined;
      return dish?.menu?.type === 'drinks';
    });

    if (section) {
      return drinkDishes.filter((orderDish) => {
        const order = orderDish.order as { table?: { section?: string } } | undefined;
        return order?.table?.section === section;
      });
    }

    return drinkDishes;
  }

  async updateOrderDishStatus(
    id: string,
    status: OrderDishStatus,
  ): Promise<OrderDish> {
    try {
      const updatedOrderDish = await this.orderDishModel
        .findOneAndUpdate(
          { _id: id },
          { status, updated: new Date() },
          { new: true },
        )
        .populate('order', '_id status totalPrice created')
        .populate('dish', '_id title price')
        .populate('staff', '_id firstName lastName position status')
        .exec();

      if (!updatedOrderDish) {
        throw new NotFoundException(
          {
            code: 204,
            message: `Unable to find any orderDish by id: ${id}`,
            name: 'updateOrderDishStatus',
            params: id,
          },
          'updateOrderDishStatus',
        );
      }

      return updatedOrderDish;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: `Cannot update status for orderDish by id: ${id}`,
          name: 'updateOrderDishStatus',
          params: { id, status },
          originalError: error,
        },
        'updateOrderDishStatus',
      );
    }
  }

  async findOrderDishesByOrderIds(orderIds: string[]): Promise<OrderDish[]> {
    if (!orderIds || orderIds.length === 0) {
      return [];
    }

    const orderDishes = await this.orderDishModel
      .find({ order: { $in: orderIds } })
      .populate('order', '_id title totalPrice status created')
      .populate('dish', '_id title price category')
      .populate('staff', '_id firstName lastName role')
      .lean()
      .exec();

    return orderDishes || [];
  }

  async bulkUpdateOrderDishesStatus(
    ids: string[],
    status: OrderDishStatus,
  ): Promise<OrderDish[]> {
    try {
      const updatedOrderDishes = await this.orderDishModel
        .updateMany(
          { _id: { $in: ids } },
          { status, updated: new Date() },
        )
        .exec();

      if (!updatedOrderDishes.acknowledged) {
        throw new InternalServerErrorException(
          {
            code: 500,
            message: 'Unable to bulk update order dishes status',
            name: 'bulkUpdateOrderDishesStatus',
            params: { ids, status },
          },
          'bulkUpdateOrderDishesStatus',
        );
      }

      // Return fresh entities after update
      const orderDishes = await this.orderDishModel
        .find({ _id: { $in: ids } })
        .populate({
          path: 'order',
          select: '_id status totalPrice created paymentMethod',
          populate: [
            {
              path: 'table',
              select: '_id name number section',
            },
            {
              path: 'staff',
              select: '_id firstName lastName position status',
            },
          ],
        })
        .populate('dish', '_id title price')
        .populate('staff', '_id firstName lastName position status')
        .lean()
        .exec();

      return orderDishes;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: 'Error while bulk updating order dishes status',
          name: 'bulkUpdateOrderDishesStatus',
          params: { ids, status },
          originalError: error,
        },
        'bulkUpdateOrderDishesStatus',
      );
    }
  }
}
