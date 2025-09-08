import { ObjectType, Field, GraphQLISODateTime, Float } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ObjectId } from 'mongodb';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { ReceiptPaymentMethod, ReceiptStatus } from '../../../basics/enums/common.enums';
import { Staff } from '../staff/staff.entity';
import { Table } from '../table/table.entity';

@Schema()
@ObjectType('Receipt')
export class Receipt extends Document {
  constructor(props: Partial<Receipt>) {
    super();
    Object.assign(this, props);
  }

  @Field(() => String)
  declare _id: ObjectId;

  // TODO: Must be change
  @Prop({ required: true })
  @Field((_type) => String)
    orderId: ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: Table.name, index: true, required: true })
  @Field(() => Table)
    table: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: Staff.name, index: true, required: true })
  @Field(() => Staff)
    staff: string;

  @Prop({ required: true })
  @Field((_type) => Float)
    total: number;

  @Prop({ enum: ReceiptPaymentMethod, required: true })
  @Field((_type) => ReceiptPaymentMethod)
    paymentMethod: ReceiptPaymentMethod;

  @Prop({ enum: ReceiptStatus, required: true })
  @Field((_type) => ReceiptStatus)
    status: ReceiptStatus;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    issued: Date;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    paid: Date;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    created: Date;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    updated: Date;
}

export const ReceiptSchema = SchemaFactory.createForClass(Receipt);
