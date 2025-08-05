import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
@ObjectType('Dish')
export class Dish extends Document {
  constructor(props: Partial<Dish>) {
    super();
    Object.assign(this, props);
  }

  @Field(() => ID)
  declare _id: string;

  @Prop()
  @Field(() => String)
    title: string;

  @Prop()
  @Field(() => String)
    description: string;
}

export const DishSchema = SchemaFactory.createForClass(Dish);
