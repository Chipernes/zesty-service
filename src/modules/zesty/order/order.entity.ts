import { ObjectType, Field, GraphQLISODateTime } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ObjectId } from 'mongodb';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { OrderPaymentMethod, OrderStatus } from '../../../basics/enums/common.enums';
import { Staff } from '../staff/staff.entity';
import { Table } from '../table/table.entity';

@Schema()
@ObjectType('Order')
export class Order extends Document {
  constructor(props: Partial<Order>) {
    super();
    Object.assign(this, props);
  }

  @Field(() => String)
  declare _id: ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: Staff.name, index: true, required: true })
  @Field((_type) => Staff)
    staff: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: Table.name, index: true, required: true })
  @Field((_type) => Table)
    table: string;

  @Prop({ enum: OrderStatus, required: true })
  @Field((_type) => OrderStatus)
    status: OrderStatus;

  @Prop({ type: Number, default: 0 })
  @Field(() => Number)
    totalPrice: number;

  @Prop({ enum: OrderPaymentMethod, default: OrderPaymentMethod.CARD })
  @Field((_type) => OrderPaymentMethod)
    paymentMethod: OrderPaymentMethod;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    created: Date;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    updated: Date;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    completed: Date;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
