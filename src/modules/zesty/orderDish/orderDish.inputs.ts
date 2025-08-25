import { InputType, Field, PartialType } from '@nestjs/graphql';
import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { OrderDishStatus, OrderPaymentMethod } from '../../../basics/enums/common.enums';

@InputType()
export class CreateOrderDishInput {
  constructor(props?: Partial<CreateOrderDishInput>) {
    Object.assign(this, props || {});
  }

  @IsString()
  @Field(() => String)
    order: string;

  @IsString()
  @Field(() => String)
    dish: string;

  @IsString()
  @Field(() => String)
    staff: string;

  @IsEnum(OrderDishStatus)
  @Field(() => OrderDishStatus, { defaultValue: OrderDishStatus.PENDING })
    status: OrderDishStatus;

  @IsNumber()
  @Field(() => Number, { defaultValue: 1 })
    quantity: number;

  @IsNumber()
  @IsOptional()
  @Field(() => Number, { nullable: true })
    price?: number;

  @IsEnum(OrderPaymentMethod)
  @Field(() => OrderPaymentMethod, { defaultValue: OrderPaymentMethod.CARD })
    paymentMethod: OrderPaymentMethod;
}

@InputType()
export class UpdateOrderDishInput extends PartialType(CreateOrderDishInput) {}
