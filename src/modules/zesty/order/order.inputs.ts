import { InputType, Field, PartialType } from '@nestjs/graphql';
import { IsEnum, IsNumber, IsString } from 'class-validator';
import { OrderPaymentMethod, OrderStatus } from '../../../basics/enums/common.enums';

@InputType()
export class CreateOrderInput {
  constructor(props?: Partial<CreateOrderInput>) {
    Object.assign(this, props || {});
  }

  @IsString()
  @Field(() => String)
    staff: string;

  @IsString()
  @Field(() => String)
    table: string;

  @IsEnum(OrderStatus)
  @Field(() => OrderStatus, { defaultValue: OrderStatus.OPEN })
    status: OrderStatus;

  @IsNumber()
  @Field(() => Number, { defaultValue: 0 })
    totalPrice: number;

  @IsEnum(OrderPaymentMethod)
  @Field(() => OrderPaymentMethod, { defaultValue: OrderPaymentMethod.CARD })
    paymentMethod: OrderPaymentMethod;
}

@InputType()
export class UpdateOrderInput extends PartialType(CreateOrderInput) {}
