import { ObjectType, Field, GraphQLISODateTime, Float, Int } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ObjectId } from 'mongodb';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { DishStatus } from '../../../basics/enums/common.enums';
import { Menu } from '../menu/menu.entity';

@Schema()
@ObjectType('Dish')
export class Dish extends Document {
  constructor(props: Partial<Dish>) {
    super();
    Object.assign(this, props);
  }

  @Field(() => String)
  declare _id: ObjectId;

  @Prop({ required: true })
  @Field((_type) => String)
    title: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: Menu.name, index: true, required: true })
  @Field(() => Menu)
    menu: string;

  @Prop({ required: true })
  @Field((_type) => String)
    description: string;

  @Prop({ required: true })
  @Field((_type) => Float)
    price: number;

  @Prop({ required: false })
  @Field((_type) => String)
    photo: string;

  @Prop({ enum: DishStatus, required: true })
  @Field((_type) => DishStatus)
    status: DishStatus;

  @Prop({ default: 0 })
  @Field((_type) => Int)
    likes: number;

  @Prop({ required: false })
  @Field((_type) => Int, { nullable: true })
    weight: number;

  @Prop({ required: false })
  @Field((_type) => Int, { nullable: true })
    calories: number;

  @Prop({ required: false })
  @Field((_type) => Int, { nullable: true })
    preparationTime: number;

  @Prop({ type: [String], default: [] })
  @Field((_type) => [String])
    allergens: string[];

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    created: Date;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    updated: Date;
}

export const DishSchema = SchemaFactory.createForClass(Dish);
