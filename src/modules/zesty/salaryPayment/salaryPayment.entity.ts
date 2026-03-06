import { ObjectType, Field, GraphQLISODateTime, Float } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ObjectId } from 'mongodb';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { PaymentStatus } from '../../../basics/enums/common.enums';
import { Staff } from '../staff/staff.entity';

@Schema()
@ObjectType('SalaryPayment')
export class SalaryPayment extends Document {
  constructor(props: Partial<SalaryPayment>) {
    super();
    Object.assign(this, props);
  }

  @Field(() => String)
  declare _id: ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: Staff.name, required: true })
  @Field(() => Staff)
    staff: Staff | string;

  @Prop({ type: Number, required: true })
  @Field(() => Float)
    baseAmount: number;

  @Prop({ type: Number, default: 0 })
  @Field(() => Float)
    bonuses: number;

  @Prop({ type: Number, default: 0 })
  @Field(() => Float)
    deductions: number;

  @Prop({ type: Number, required: true })
  @Field(() => Float)
    totalAmount: number;

  @Prop({ type: Date, required: true })
  @Field(() => GraphQLISODateTime)
    periodStart: Date;

  @Prop({ type: Date, required: true })
  @Field(() => GraphQLISODateTime)
    periodEnd: Date;

  @Prop({ type: Number, required: false })
  @Field(() => Float, { nullable: true })
    hoursWorked?: number;

  @Prop({ type: Number, required: false })
  @Field(() => Float, { nullable: true })
    shiftsWorked?: number;

  @Prop({ enum: PaymentStatus, default: PaymentStatus.PENDING })
  @Field(() => PaymentStatus)
    status: PaymentStatus;

  @Prop({ required: false })
  @Field(() => String, { nullable: true })
    notes?: string;

  @Prop({ type: Date, required: false })
  @Field(() => GraphQLISODateTime, { nullable: true })
    paidAt?: Date;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    created: Date;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    updated: Date;
}

export const SalaryPaymentSchema = SchemaFactory.createForClass(SalaryPayment);
