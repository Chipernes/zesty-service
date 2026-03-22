import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Dish, DishSchema } from '../dish/dish.entity';
import { DishIngredient, DishIngredientSchema } from '../dishIngredient/dishIngredient.entity';
import { Ingredient, IngredientSchema } from '../ingredient/ingredient.entity';
import { OrderDish, OrderDishSchema } from '../orderDish/orderDish.entity';
import { AIAnalyticsResolver } from './aiAnalytics.resolver';
import { AIAnalyticsService } from './aiAnalytics.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Dish.name, schema: DishSchema },
      { name: DishIngredient.name, schema: DishIngredientSchema },
      { name: OrderDish.name, schema: OrderDishSchema },
      { name: Ingredient.name, schema: IngredientSchema },
    ]),
  ],
  providers: [AIAnalyticsService, AIAnalyticsResolver],
  exports: [AIAnalyticsService],
})
export class AIAnalyticsModule {}
