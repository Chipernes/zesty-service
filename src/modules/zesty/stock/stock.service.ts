import { Injectable } from '@nestjs/common';
import { ObjectType, Field } from '@nestjs/graphql';
import { DishIngredientService } from '../dishIngredient/dishIngredient.service';
import { Ingredient } from '../ingredient/ingredient.entity';
import { IngredientService } from '../ingredient/ingredient.service';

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

    const missingIngredients: MissingIngredient[] = dishIngredients
      .map((di) => {
        const ingredient = di.ingredient as unknown as Ingredient;
        return { ingredient, di };
      })
      .filter(({ ingredient, di }) => ingredient.stock < di.quantity)
      .map(({ ingredient, di }) => ({
        ingredientId: ingredient._id.toString(),
        ingredientTitle: ingredient.title,
        required: di.quantity,
        available: ingredient.stock,
      }));

    return {
      dishId,
      isAvailable: missingIngredients.length === 0,
      missingIngredients,
    };
  }

  async checkMultipleDishesAvailability(dishIds: string[]): Promise<DishAvailability[]> {
    const results = await Promise.all(
      dishIds.map((dishId) => this.checkDishAvailability(dishId)),
    );
    return results;
  }

  async deductIngredientsForDish(dishId: string, quantity = 1): Promise<void> {
    const dishIngredients = await this.dishIngredientService.findByDishId(dishId);

    await Promise.all(
      dishIngredients.map((di) => {
        const ingredient = di.ingredient as unknown as Ingredient;
        const amountToDeduct = di.quantity * quantity;
        return this.ingredientService.deductStock(ingredient._id.toString(), amountToDeduct);
      }),
    );
  }
}
