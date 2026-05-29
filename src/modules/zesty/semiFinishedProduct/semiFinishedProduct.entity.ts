import { Field, Float, GraphQLISODateTime, ObjectType } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ObjectId } from 'mongodb';
import mongoose, { Document } from 'mongoose';
import { IngredientUnit } from '../../../basics/enums/common.enums';

@ObjectType('RecipeItem')
export class RecipeItem {
  @Field(() => String)
    ingredient: ObjectId;

  @Field(() => Float)
    quantity: number;
}

@Schema()
@ObjectType('SemiFinishedProduct')
export class SemiFinishedProduct extends Document {
  constructor(props: Partial<SemiFinishedProduct>) {
    super();
    Object.assign(this, props);
  }

  @Field(() => String)
  declare _id: ObjectId;

  @Prop({ required: true })
  @Field(() => String)
    title: string;

  @Prop({ required: false })
  @Field(() => String, { nullable: true })
    description: string;

  @Prop({ enum: IngredientUnit, required: true })
  @Field(() => IngredientUnit)
    unit: IngredientUnit;

  @Prop({ required: true, default: 0 })
  @Field(() => Float)
    stock: number;

  @Prop({ required: false })
  @Field(() => GraphQLISODateTime, { nullable: true })
    productionDate: Date;

  @Prop({ required: false })
  @Field(() => GraphQLISODateTime, { nullable: true })
    expiryDate: Date;

  @Prop({ required: false })
  @Field(() => String, { nullable: true })
    storageConditions: string;

  @Prop({
    type: [{
      ingredient: { type: mongoose.Schema.Types.ObjectId, ref: 'Ingredient' },
      quantity: { type: Number },
    }],
    required: false,
  })
  @Field(() => [RecipeItem], { nullable: true })
    recipe: RecipeItem[];

  @Prop({ required: false, default: 1 })
  @Field(() => Float)
    outputQuantity: number;

  @Prop({ required: false })
  @Field(() => Float, { nullable: true })
    shelfLifeHours: number;

  @Prop({ required: false, default: 0 })
  @Field(() => Float)
    costPerUnit: number;

  @Prop({ required: false })
  @Field(() => String, { nullable: true })
    photo: string;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    created: Date;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    updated: Date;
}

export const SemiFinishedProductSchema = SchemaFactory.createForClass(SemiFinishedProduct);
