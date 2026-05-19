import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DishIngredient } from './dishIngredient.entity';
import { CreateDishIngredientInput, UpdateDishIngredientInput } from './dishIngredient.inputs';

@Injectable()
export class DishIngredientActions {
  constructor(
    @InjectModel(DishIngredient.name)
    private readonly dishIngredientModel: Model<DishIngredient>,
  ) {}

  async saveNewDishIngredientToDb(createInput: CreateDishIngredientInput): Promise<DishIngredient> {
    try {
      const dishIngredient = await this.dishIngredientModel.create({
        ...createInput,
        created: new Date(),
        updated: new Date(),
      });

      return dishIngredient;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: 'Unable to create the DishIngredient record',
          name: 'saveNewDishIngredientToDb',
          originalError: error,
          params: createInput,
        },
        'saveNewDishIngredientToDb',
      );
    }
  }

  async findAllDishIngredients(): Promise<DishIngredient[]> {
    const dishIngredients = await this.dishIngredientModel
      .find()
      .exec();

    if (!dishIngredients || dishIngredients.length === 0) {
      throw new NotFoundException(
        {
          code: 204,
          message: 'Unable to find any DishIngredient records',
          name: 'findAllDishIngredients',
        },
        'findAllDishIngredients',
      );
    }

    return dishIngredients;
  }

  async findDishIngredientById(id: string): Promise<DishIngredient> {
    const dishIngredient = await this.dishIngredientModel
      .findOne(
        { _id: id },
      ).exec();

    if (!dishIngredient) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any DishIngredient by id: ${id}`,
          name: 'findDishIngredientById',
          params: id,
        },
        'findDishIngredientById',
      );
    }

    return dishIngredient;
  }

  async updateDishIngredientById(id: string, updateInput: UpdateDishIngredientInput): Promise<DishIngredient> {
    try {
      const updatedDishIngredient = await this.dishIngredientModel.findOneAndUpdate(
        { _id: id },
        {
          ...updateInput,
          updated: new Date(),
        },
        { new: true },
      ).exec();

      if (!updatedDishIngredient) {
        throw new NotFoundException(
          {
            code: 204,
            message: `Unable to find any DishIngredient by id: ${id}`,
            name: 'updateDishIngredientById',
            params: id,
          },
          'updateDishIngredientById',
        );
      }

      return updatedDishIngredient;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: `Cannot find and update the DishIngredient by id: ${id}`,
          name: 'updateDishIngredientById',
          params: { id, updateInput },
        },
        'updateDishIngredientById',
      );
    }
  }

  async removeDishIngredientById(id: string): Promise<DishIngredient> {
    const deletedDishIngredient = await this.dishIngredientModel
      .findOneAndDelete(
        { _id: id },
      ).exec();

    if (!deletedDishIngredient) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any DishIngredient by id: ${id}`,
          name: 'removeDishIngredientById',
          params: id,
        },
        'removeDishIngredientById',
      );
    }

    return deletedDishIngredient;
  }

  async findByDishId(dishId: string): Promise<DishIngredient[]> {
    const dishIngredients = await this.dishIngredientModel
      .find({ dish: dishId })
      .populate('ingredient')
      .populate('semiFinishedProduct')
      .exec();

    return dishIngredients || [];
  }

  async findByDishIds(dishIds: string[]): Promise<DishIngredient[]> {
    const dishIngredients = await this.dishIngredientModel
      .find({ dish: { $in: dishIds } })
      .populate('ingredient')
      .populate('semiFinishedProduct')
      .exec();

    return dishIngredients || [];
  }

  async removeByDishId(dishId: string): Promise<void> {
    await this.dishIngredientModel.deleteMany({ dish: dishId }).exec();
  }
}
