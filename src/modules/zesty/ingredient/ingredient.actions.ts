import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Ingredient } from './ingredient.entity';
import { CreateIngredientInput, UpdateIngredientInput } from './ingredient.inputs';

@Injectable()
export class IngredientActions {
  constructor(
    @InjectModel(Ingredient.name)
    private readonly ingredientModel: Model<Ingredient>,
  ) {}

  async saveNewIngredientToDb(createIngredientInput: CreateIngredientInput): Promise<Ingredient> {
    try {
      const ingredient = await this.ingredientModel.create({
        ...createIngredientInput,
        created: new Date(),
        updated: new Date(),
      });

      return ingredient;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: 'Unable to create the ingredient record',
          name: 'saveNewIngredientToDb',
          originalError: error,
          params: createIngredientInput,
        },
        'saveNewIngredientToDb',
      );
    }
  }

  async findAllIngredients(): Promise<Ingredient[]> {
    const ingredients = await this.ingredientModel
      .find()
      .exec();

    if (!ingredients || ingredients.length === 0) {
      throw new NotFoundException(
        {
          code: 204,
          message: 'Unable to find any ingredient records',
          name: 'findAllIngredients',
        },
        'findAllIngredients',
      );
    }

    return ingredients;
  }

  async findIngredientById(id: string): Promise<Ingredient> {
    const ingredient = await this.ingredientModel
      .findOne(
        { _id: id },
      ).exec();

    if (!ingredient) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any ingredient by id: ${id}`,
          name: 'findIngredientById',
          params: id,
        },
        'findIngredientById',
      );
    }

    return ingredient;
  }

  async updateIngredientById(id: string, updateIngredientInput: UpdateIngredientInput): Promise<Ingredient> {
    try {
      const updatedIngredient = await this.ingredientModel.findOneAndUpdate(
        { _id: id },
        {
          ...updateIngredientInput,
          updated: new Date(),
        },
        { new: true },
      ).exec();

      if (!updatedIngredient) {
        throw new NotFoundException(
          {
            code: 204,
            message: `Unable to find any ingredient by id: ${id}`,
            name: 'updateIngredientById',
            params: id,
          },
          'updateIngredientById',
        );
      }

      return updatedIngredient;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: `Cannot find and update the ingredient by id: ${id}`,
          name: 'updateIngredientById',
          params: { id, updateIngredientInput },
        },
        'updateIngredientById',
      );
    }
  }

  async removeIngredientById(id: string): Promise<Ingredient> {
    const deletedIngredient = await this.ingredientModel
      .findOneAndDelete(
        { _id: id },
      ).exec();

    if (!deletedIngredient) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any ingredient by id: ${id}`,
          name: 'removeIngredientById',
          params: id,
        },
        'removeIngredientById',
      );
    }

    return deletedIngredient;
  }

  async findLowStockIngredients(): Promise<Ingredient[]> {
    const ingredients = await this.ingredientModel
      .find({
        $expr: { $lte: ['$stock', '$minStockLevel'] },
      })
      .exec();

    return ingredients || [];
  }

  async updateStock(id: string, quantity: number): Promise<Ingredient> {
    const updatedIngredient = await this.ingredientModel.findOneAndUpdate(
      { _id: id },
      {
        stock: quantity,
        updated: new Date(),
      },
      { new: true },
    ).exec();

    if (!updatedIngredient) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any ingredient by id: ${id}`,
          name: 'updateStock',
          params: id,
        },
        'updateStock',
      );
    }

    return updatedIngredient;
  }

  async deductStock(id: string, quantity: number): Promise<Ingredient> {
    const ingredient = await this.ingredientModel.findById(id).exec();

    if (!ingredient) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any ingredient by id: ${id}`,
          name: 'deductStock',
          params: id,
        },
        'deductStock',
      );
    }

    const newStock = Math.max(0, ingredient.stock - quantity);

    const updatedIngredient = await this.ingredientModel.findOneAndUpdate(
      { _id: id },
      {
        stock: newStock,
        updated: new Date(),
      },
      { new: true },
    ).exec();

    if (!updatedIngredient) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to update ingredient stock by id: ${id}`,
          name: 'deductStock',
          params: id,
        },
        'deductStock',
      );
    }

    return updatedIngredient;
  }

  async findIngredientsByIds(ids: string[]): Promise<Ingredient[]> {
    const ingredients = await this.ingredientModel
      .find({ _id: { $in: ids } })
      .exec();

    return ingredients || [];
  }
}
