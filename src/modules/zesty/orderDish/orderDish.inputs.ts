import { InputType, Field } from '@nestjs/graphql';
import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { OrderDishSource, OrderDishStatus, OrderPaymentMethod } from '../../../basics/enums/common.enums';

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

  @IsEnum(OrderDishSource)
  @IsOptional()
  @Field(() => OrderDishSource, { defaultValue: OrderDishSource.WAITER, nullable: true })
    source?: OrderDishSource;
}

@InputType()
export class UpdateOrderDishInput {
  @IsString()
  @IsOptional()
  @Field(() => String, { nullable: true })
    order?: string;

  @IsString()
  @IsOptional()
  @Field(() => String, { nullable: true })
    dish?: string;

  @IsString()
  @IsOptional()
  @Field(() => String, { nullable: true })
    staff?: string;

  @IsEnum(OrderDishStatus)
  @IsOptional()
  @Field(() => OrderDishStatus, { nullable: true })
    status?: OrderDishStatus;

  @IsNumber()
  @IsOptional()
  @Field(() => Number, { nullable: true })
    quantity?: number;

  @IsNumber()
  @IsOptional()
  @Field(() => Number, { nullable: true })
    price?: number;

  @IsEnum(OrderPaymentMethod)
  @IsOptional()
  @Field(() => OrderPaymentMethod, { nullable: true })
    paymentMethod?: OrderPaymentMethod;

  @IsEnum(OrderDishSource)
  @IsOptional()
  @Field(() => OrderDishSource, { nullable: true })
    source?: OrderDishSource;
}
