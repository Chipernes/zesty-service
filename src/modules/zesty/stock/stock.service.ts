import { Injectable } from '@nestjs/common';
import { DishIngredientService } from '../dishIngredient/dishIngredient.service';
import { Ingredient } from '../ingredient/ingredient.entity';
import { IngredientService } from '../ingredient/ingredient.service';
import { SemiFinishedProduct } from '../semiFinishedProduct/semiFinishedProduct.entity';
import { SemiFinishedProductService } from '../semiFinishedProduct/semiFinishedProduct.service';
import { MissingItem, DishAvailability } from './stock.types';

export { MissingItem, DishAvailability };

@Injectable()
export class StockService {
  constructor(
    private readonly dishIngredientService: DishIngredientService,
    private readonly ingredientService: IngredientService,
    private readonly semiFinishedProductService: SemiFinishedProductService,
  ) {}

  async checkDishAvailability(dishId: string): Promise<DishAvailability> {
    const dishIngredients = await this.dishIngredientService.findByDishId(dishId);

    const missingItems: MissingItem[] = [];

    dishIngredients.forEach((di) => {
      if (di.semiFinishedProduct) {
        const sfp = di.semiFinishedProduct as unknown as SemiFinishedProduct;
        if (sfp.stock < di.quantity) {
          missingItems.push({
            itemId: sfp._id.toString(),
            itemTitle: sfp.title,
            itemType: 'semiFinishedProduct',
            required: di.quantity,
            available: sfp.stock,
            unit: sfp.unit,
          });
        }
      } else if (di.ingredient) {
        const ingredient = di.ingredient as unknown as Ingredient;
        if (ingredient.stock < di.quantity) {
          missingItems.push({
            itemId: ingredient._id.toString(),
            itemTitle: ingredient.title,
            itemType: 'ingredient',
            required: di.quantity,
            available: ingredient.stock,
            unit: ingredient.unit,
          });
        }
      }
    });

    return {
      dishId,
      isAvailable: missingItems.length === 0,
      missingItems,
    };
  }

  async checkMultipleDishesAvailability(dishIds: string[]): Promise<DishAvailability[]> {
    const results = await Promise.all(
      dishIds.map((dishId) => this.checkDishAvailability(dishId)),
    );
    return results;
  }

  async deductItemsForDish(dishId: string, quantity = 1): Promise<void> {
    const dishIngredients = await this.dishIngredientService.findByDishId(dishId);

    await Promise.all(
      dishIngredients.map((di) => {
        const amountToDeduct = di.quantity * quantity;

        if (di.semiFinishedProduct) {
          const sfp = di.semiFinishedProduct as unknown as SemiFinishedProduct;
          return this.semiFinishedProductService.deductStock(sfp._id.toString(), amountToDeduct);
        }

        const ingredient = di.ingredient as unknown as Ingredient;
        return this.ingredientService.deductStock(ingredient._id.toString(), amountToDeduct);
      }),
    );
  }
}
