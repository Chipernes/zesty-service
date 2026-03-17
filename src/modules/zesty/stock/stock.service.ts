import { Injectable } from '@nestjs/common';
import { ObjectType, Field } from '@nestjs/graphql';
import { DishIngredientService } from '../dishIngredient/dishIngredient.service';
import { IngredientService } from '../ingredient/ingredient.service';
import { Ingredient } from '../ingredient/ingredient.entity';

@ObjectType()
export class MissingIngredient {
  @Field(() => String)
    ingredientId: string;

  @Field(() => String)
    ingredientTitle: string;

  @Field(() => Number)
    required: number;

  @Field(() => Number)
    available: number;
}

@ObjectType()
export class DishAvailability {
  @Field(() => String)
    dishId: string;

  @Field(() => Boolean)
    isAvailable: boolean;

  @Field(() => [MissingIngredient])
    missingIngredients: MissingIngredient[];
}

@Injectable()
export class StockService {
  constructor(
    private readonly dishIngredientService: DishIngredientService,
    private readonly ingredientService: IngredientService,
  ) {}

  async checkDishAvailability(dishId: string): Promise<DishAvailability> {
    const dishIngredients = await this.dishIngredientService.findByDishId(dishId);
    const missingIngredients: MissingIngredient[] = [];

    for (const di of dishIngredients) {
      const ingredient = di.ingredient as unknown as Ingredient;
      if (ingredient.stock < di.quantity) {
        missingIngredients.push({
          ingredientId: ingredient._id.toString(),
          ingredientTitle: ingredient.title,
          required: di.quantity,
          available: ingredient.stock,
        });
      }
    }

    return {
      dishId,
      isAvailable: missingIngredients.length === 0,
      missingIngredients,
    };
  }

  async checkMultipleDishesAvailability(dishIds: string[]): Promise<DishAvailability[]> {
    const results: DishAvailability[] = [];

    for (const dishId of dishIds) {
      const availability = await this.checkDishAvailability(dishId);
      results.push(availability);
    }

    return results;
  }

  async deductIngredientsForDish(dishId: string, quantity: number = 1): Promise<void> {
    const dishIngredients = await this.dishIngredientService.findByDishId(dishId);

    for (const di of dishIngredients) {
      const ingredient = di.ingredient as unknown as Ingredient;
      const amountToDeduct = di.quantity * quantity;
      await this.ingredientService.deductStock(ingredient._id.toString(), amountToDeduct);
    }
  }
}
