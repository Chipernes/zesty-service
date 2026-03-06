import { InputType, Field, PartialType, Float, GraphQLISODateTime } from '@nestjs/graphql';
import { IsString, IsEnum, IsOptional, IsNumber, IsDate } from 'class-validator';
import { PaymentStatus } from '../../../basics/enums/common.enums';

@InputType()
export class CreateSalaryPaymentInput {
  constructor(props?: Partial<CreateSalaryPaymentInput>) {
    Object.assign(this, props || {});
  }

  @IsString()
  @Field(() => String)
    staff: string;

  @IsNumber()
  @Field(() => Float)
    baseAmount: number;

  @IsOptional()
  @IsNumber()
  @Field(() => Float, { nullable: true })
    bonuses?: number;

  @IsOptional()
  @IsNumber()
  @Field(() => Float, { nullable: true })
    deductions?: number;

  @IsDate()
    @Field(() => GraphQLISODateTime)
    periodStart: Date;

  @IsDate()
    @Field(() => GraphQLISODateTime)
    periodEnd: Date;

  @IsOptional()
  @IsNumber()
  @Field(() => Float, { nullable: true })
    hoursWorked?: number;

  @IsOptional()
  @IsNumber()
  @Field(() => Float, { nullable: true })
    shiftsWorked?: number;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    notes?: string;
}

@InputType()
export class UpdateSalaryPaymentInput extends PartialType(CreateSalaryPaymentInput) {
  @IsOptional()
  @IsEnum(PaymentStatus)
  @Field(() => PaymentStatus, { nullable: true })
    status?: PaymentStatus;
}

@InputType()
export class SalaryPaymentFilterInput {
  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    staffId?: string;

  @IsOptional()
  @IsEnum(PaymentStatus)
  @Field(() => PaymentStatus, { nullable: true })
    status?: PaymentStatus;

  @IsOptional()
  @IsDate()
    @Field(() => GraphQLISODateTime, { nullable: true })
    periodFrom?: Date;

  @IsOptional()
  @IsDate()
    @Field(() => GraphQLISODateTime, { nullable: true })
    periodTo?: Date;
}
