import { ObjectType, Field, Float } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ObjectId } from 'mongodb';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { Dish } from '../dish/dish.entity';
import { Ingredient } from '../ingredient/ingredient.entity';
import { SemiFinishedProduct } from '../semiFinishedProduct/semiFinishedProduct.entity';

@ObjectType('MissingItem')
export class MissingItem {
  @Field(() => String)
    itemId: string;

  @Field(() => String)
    itemTitle: string;

  @Field(() => String)
    itemType: 'ingredient' | 'semiFinishedProduct';

  @Field(() => Float)
    required: number;

  @Field(() => Float)
    available: number;

  @Field(() => String)
    unit: string;
}

@ObjectType('DishAvailability')
export class DishAvailability {
  @Field(() => String)
    dishId: string;

  @Field(() => Boolean)
    isAvailable: boolean;

  @Field(() => [MissingItem])
    missingItems: MissingItem[];
}

@Schema()
@ObjectType('DishIngredient')
export class DishIngredient extends Document {
  @Field(() => String)
  declare _id: ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: Dish.name, required: true })
  @Field(() => Dish)
    dish: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: Ingredient.name, required: false })
  @Field(() => Ingredient, { nullable: true })
    ingredient: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: SemiFinishedProduct.name, required: false })
  @Field(() => SemiFinishedProduct, { nullable: true })
    semiFinishedProduct: string;

  @Prop({ required: true })
  @Field(() => Float)
    quantity: number;

  @Prop(() => Date)
  @Field(() => Date)
    created: Date;

  @Prop(() => Date)
  @Field(() => Date)
    updated: Date;
}

export const DishIngredientSchema = SchemaFactory.createForClass(DishIngredient);
