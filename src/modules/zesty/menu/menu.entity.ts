import { ObjectType, Field, GraphQLISODateTime } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ObjectId } from 'mongodb';
import { Document } from 'mongoose';

@Schema()
@ObjectType('Menu')
export class Menu extends Document {
  constructor(props: Partial<Menu>) {
    super();
    Object.assign(this, props);
  }

  @Field(() => String)
  declare _id: ObjectId;

  @Prop({ required: true })
  @Field((_type) => String)
    title: string;

  @Prop()
  @Field((_type) => String, { nullable: true })
    type?: string;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    created: Date;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    updated: Date;
}

export const MenuSchema = SchemaFactory.createForClass(Menu);
