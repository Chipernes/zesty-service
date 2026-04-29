import { Field, Float, GraphQLISODateTime, ObjectType } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ObjectId } from 'mongodb';
import { Document } from 'mongoose';
import { IngredientUnit } from '../../../basics/enums/common.enums';

@Schema()
@ObjectType('Ingredient')
export class Ingredient extends Document {
  constructor(props: Partial<Ingredient>) {
    super();
    Object.assign(this, props);
  }

  @Field(() => String)
  declare _id: ObjectId;

  @Prop({ required: true })
  @Field(() => String)
    title: string;

  @Prop({ enum: IngredientUnit, required: true })
  @Field((_type) => IngredientUnit)
    unit: IngredientUnit;

  @Prop({ required: true })
  @Field((_type) => Float)
    stock: number;

  @Prop({ required: false, default: 0 })
  @Field((_type) => Float)
    minStockLevel: number;

  @Prop({ required: false, default: 0 })
  @Field((_type) => Float)
    costPerUnit: number;

  @Prop({ required: true })
  @Field((_type) => Boolean)
    isAllergic: boolean;

  @Prop({ required: false })
  @Field((_type) => String, { nullable: true })
    photo: string;

  @Prop({ required: false })
  @Field(() => GraphQLISODateTime, { nullable: true })
    receivedDate: Date;

  @Prop({ required: false })
  @Field(() => GraphQLISODateTime, { nullable: true })
    expiryDate: Date;

  @Prop({ required: false })
  @Field((_type) => String, { nullable: true })
    storageConditions: string;

  @Prop({ required: false })
  @Field((_type) => String, { nullable: true })
    supplier: string;

  @Prop({ required: false })
  @Field((_type) => String, { nullable: true })
    batchNote: string;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    created: Date;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    updated: Date;
}

export const IngredientSchema = SchemaFactory.createForClass(Ingredient);
