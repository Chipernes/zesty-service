import { InputType, Field, PartialType, Float } from '@nestjs/graphql';
import {
  IsNumber,
  IsEnum,
  IsOptional,
  IsDate, IsString,
} from 'class-validator';
import { ReceiptPaymentMethod, ReceiptStatus } from '../../../basics/enums/common.enums';

@InputType()
export class CreateReceiptInput {
  constructor(props?: Partial<CreateReceiptInput>) {
    Object.assign(this, props || {});
  }

  @IsString()
  @Field(() => String)
    orderId: string;

  @IsString()
  @Field(() => String)
    table: string;

  @IsString()
  @Field(() => String)
    staff: string;

  @IsNumber()
  @Field(() => Float)
    total: number;

  @IsEnum(ReceiptPaymentMethod)
  @Field(() => ReceiptPaymentMethod)
    paymentMethod: ReceiptPaymentMethod;

  @IsEnum(ReceiptStatus)
  @Field(() => ReceiptStatus)
    status: ReceiptStatus;

  @IsOptional()
  @IsDate()
  @Field(() => Date)
    issued?: Date;

  @IsOptional()
  @IsDate()
  @Field(() => Date)
    paid?: Date;
}

@InputType()
export class UpdateReceiptInput extends PartialType(CreateReceiptInput) {}
