import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Dish } from './dish.entity';
import { CreateDishInput, UpdateDishInput } from './dish.inputs';

@Injectable()
export class DishActions {
  constructor(
    @InjectModel(Dish.name)
    private readonly DishModel: Model<Dish>,
  ) {}

  async saveNewDishToDb(createDishInput: CreateDishInput): Promise<Dish> {
    try {
      const dish = await this.DishModel.create({
        ...createDishInput,
        created: new Date(),
        updated: new Date(),
      });

      const populatedDish = await this.DishModel.findById(dish._id).populate('menu').exec();
      if (!populatedDish) {
        throw new NotFoundException(`Dish with id ${dish._id} not found after creation`);
      }
      return populatedDish;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: 'Unable to create the dish record',
          name: 'saveNewDishToDb',
          originalError: error,
          params: createDishInput,
        },
        'saveNewDishToDb',
      );
    }
  }

  async findAllDishes(): Promise<Dish[]> {
    const dishes = await this.DishModel
      .find()
      .populate('menu')
      .exec();

    if (!dishes || dishes.length === 0) {
      throw new NotFoundException(
        {
          code: 204,
          message: 'Unable to find any dish records',
          name: 'findAllDishes',
        },
        'findAllDishes',
      );
    }

    return dishes;
  }

  async findDishById(id: string): Promise<Dish> {
    const dish = await this.DishModel.findOne(
      { _id: id },
    ).populate('menu').exec();

    if (!dish) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any dish by id: ${id}`,
          name: 'findDishById',
          params: id,
        },
        'findDishById',
      );
    }

    return dish;
  }

  async updateDishById(id: string, updateDishInput: UpdateDishInput): Promise<Dish> {
    try {
      const updatedDish = await this.DishModel.findOneAndUpdate(
        { _id: id },
        {
          ...updateDishInput,
          updated: new Date(),
        },
        { new: true },
      ).populate('menu').exec();

      if (!updatedDish) {
        throw new NotFoundException(
          {
            code: 204,
            message: `Unable to find any dish by id: ${id}`,
            name: 'updateDishById',
            params: id,
          },
          'updateDishById',
        );
      }

      return updatedDish;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: `Cannot find and update the dish by id: ${id}`,
          name: 'updateDishById',
          params: { id, updateDishInput },
        },
        'updateDishById',
      );
    }
  }

  async removeDishById(id: string): Promise<Dish> {
    const deletedDish = await this.DishModel.findOneAndDelete(
      { _id: id },
    ).populate('menu').exec();

    if (!deletedDish) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any dish by id: ${id}`,
          name: 'removeDishById',
          params: id,
        },
        'removeDishById',
      );
    }

    return deletedDish;
  }

  async incrementLikes(id: string): Promise<Dish> {
    const updatedDish = await this.DishModel.findOneAndUpdate(
      { _id: id },
      { $inc: { likes: 1 } },
      { new: true },
    ).populate('menu').exec();

    if (!updatedDish) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any dish by id: ${id}`,
          name: 'incrementLikes',
          params: id,
        },
        'incrementLikes',
      );
    }

    return updatedDish;
  }
}
