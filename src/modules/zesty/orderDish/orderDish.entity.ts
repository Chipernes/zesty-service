import { ObjectType, Field, GraphQLISODateTime } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ObjectId } from 'mongodb';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { OrderDishSource, OrderDishStatus, OrderPaymentMethod } from '../../../basics/enums/common.enums';
import { Dish } from '../dish/dish.entity';
import { Order } from '../order/order.entity';
import { Staff } from '../staff/staff.entity';

@Schema()
@ObjectType('OrderDish')
export class OrderDish extends Document {
  constructor(props: Partial<OrderDish>) {
    super();
    Object.assign(this, props);
  }

  @Field(() => String)
  declare _id: ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: Order.name, index: true, required: true })
  @Field((_type) => Order)
    order: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: Dish.name, index: true, required: true })
  @Field((_type) => Dish)
    dish: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: Staff.name, index: true, required: true })
  @Field((_type) => Staff)
    staff: string;

  @Prop({ enum: OrderDishStatus, required: true })
  @Field((_type) => OrderDishStatus)
    status: OrderDishStatus;

  @Prop({ type: Number, default: 1 })
  @Field(() => Number)
    quantity: number;

  @Prop({ type: Number })
  @Field(() => Number)
    price: number;

  @Prop({ enum: OrderPaymentMethod, default: OrderPaymentMethod.CARD, required: false })
  @Field((_type) => OrderPaymentMethod, { nullable: true })
    paymentMethod?: OrderPaymentMethod;

  @Prop({ enum: OrderDishSource, default: OrderDishSource.WAITER, required: false })
  @Field((_type) => OrderDishSource, { nullable: true })
    source?: OrderDishSource;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    created: Date;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    updated: Date;

  @Prop({ type: Date, default: null })
  @Field(() => GraphQLISODateTime, { nullable: true })
    prepared: Date;
}

export const OrderDishSchema = SchemaFactory.createForClass(OrderDish);
