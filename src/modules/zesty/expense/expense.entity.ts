import { ObjectType, Field, GraphQLISODateTime, Float } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ObjectId } from 'mongodb';
import { Document } from 'mongoose';
import { ExpenseCategory } from '../../../basics/enums/common.enums';

@Schema()
@ObjectType('Expense')
export class Expense extends Document {
  constructor(props: Partial<Expense>) {
    super();
    Object.assign(this, props);
  }

  @Field(() => String)
  declare _id: ObjectId;

  @Prop({ enum: ExpenseCategory, required: true })
  @Field(() => ExpenseCategory)
    category: ExpenseCategory;

  @Prop({ type: Number, required: true })
  @Field(() => Float)
    amount: number;

  @Prop({ required: true })
  @Field(() => String)
    description: string;

  @Prop({ type: Date, required: true })
  @Field(() => GraphQLISODateTime)
    date: Date;

  @Prop({ required: false })
  @Field(() => String, { nullable: true })
    supplier?: string;

  @Prop({ required: false })
  @Field(() => String, { nullable: true })
    invoiceNumber?: string;

  @Prop({ required: false })
  @Field(() => String, { nullable: true })
    attachmentUrl?: string;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    created: Date;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    updated: Date;
}

export const ExpenseSchema = SchemaFactory.createForClass(Expense);
