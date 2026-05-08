import { Injectable } from '@nestjs/common';
import { Ingredient } from '../ingredient/ingredient.entity';
import { SemiFinishedProduct } from '../semiFinishedProduct/semiFinishedProduct.entity';
import { MissingItem, DishAvailability } from '../stock/stock.service';
import { DishIngredientActions } from './dishIngredient.actions';
import { DishIngredient } from './dishIngredient.entity';
import { CreateDishIngredientInput, UpdateDishIngredientInput, DishIngredientItemInput } from './dishIngredient.inputs';

@Injectable()
export class DishIngredientService {
  constructor(
    private readonly actions: DishIngredientActions,
  ) {}

  async create(createDishIngredientInput: CreateDishIngredientInput): Promise<DishIngredient> {
    const createdDishIngredient = await this.actions.saveNewDishIngredientToDb(createDishIngredientInput);
    return createdDishIngredient;
  }

  async findAll(): Promise<DishIngredient[]> {
    const allDishIngredients = await this.actions.findAllDishIngredients();
    return allDishIngredients;
  }

  async findOne(id: string): Promise<DishIngredient> {
    const dishIngredient = await this.actions.findDishIngredientById(id);
    return dishIngredient;
  }

  async update(id: string, updateDishIngredientInput: UpdateDishIngredientInput): Promise<DishIngredient> {
    const updatedDishIngredient = await this.actions.updateDishIngredientById(id, updateDishIngredientInput);
    return updatedDishIngredient;
  }

  async remove(id: string): Promise<DishIngredient> {
    const removedDishIngredient = await this.actions.removeDishIngredientById(id);
    return removedDishIngredient;
  }

  async findByDishId(dishId: string): Promise<DishIngredient[]> {
    const dishIngredients = await this.actions.findByDishId(dishId);
    return dishIngredients;
  }

  async findByDishIds(dishIds: string[]): Promise<DishIngredient[]> {
    const dishIngredients = await this.actions.findByDishIds(dishIds);
    return dishIngredients;
  }

  async checkAvailability(dishId: string, quantity = 1): Promise<DishAvailability> {
    const dishIngredients = await this.actions.findByDishId(dishId);

    const missingItems: MissingItem[] = dishIngredients.reduce((acc: MissingItem[], di) => {
      const requiredAmount = di.quantity * quantity;

      if (di.ingredient) {
        const ingredient = di.ingredient as unknown as Ingredient;
        if (ingredient.stock < requiredAmount) {
          acc.push({
            itemId: ingredient._id?.toString() || '',
            itemTitle: ingredient.title,
            itemType: 'ingredient',
            required: requiredAmount,
            available: ingredient.stock,
            unit: ingredient.unit,
          });
        }
      }

      if (di.semiFinishedProduct) {
        const sfp = di.semiFinishedProduct as unknown as SemiFinishedProduct;
        if (sfp.stock < requiredAmount) {
          acc.push({
            itemId: sfp._id?.toString() || '',
            itemTitle: sfp.title,
            itemType: 'semiFinishedProduct',
            required: requiredAmount,
            available: sfp.stock,
            unit: sfp.unit,
          });
        }
      }

      return acc;
    }, []);

    return {
      dishId,
      isAvailable: missingItems.length === 0,
      missingItems,
    };
  }

  async setDishIngredients(dishId: string, ingredients: DishIngredientItemInput[]): Promise<DishIngredient[]> {
    await this.actions.removeByDishId(dishId);

    const validIngredients = ingredients.filter(
      (item) => (item.ingredient || item.semiFinishedProduct) && item.quantity > 0,
    );

    const createPromises = validIngredients.map((item) => this.actions.saveNewDishIngredientToDb({
      dish: dishId,
      ingredient: item.ingredient,
      semiFinishedProduct: item.semiFinishedProduct,
      quantity: item.quantity,
    }));

    return Promise.all(createPromises);
  }
}
