import { InputType, Field, PartialType, Float, GraphQLISODateTime } from '@nestjs/graphql';
import { IsString, IsEnum, IsOptional, IsNumber, IsDate } from 'class-validator';
import { IncomeCategory } from '../../../basics/enums/common.enums';

@InputType()
export class CreateIncomeInput {
  constructor(props?: Partial<CreateIncomeInput>) {
    Object.assign(this, props || {});
  }

  @IsEnum(IncomeCategory)
  @Field(() => IncomeCategory)
    category: IncomeCategory;

  @IsNumber()
  @Field(() => Float)
    amount: number;

  @IsString()
  @Field(() => String)
    description: string;

  @IsDate()
  @Field(() => GraphQLISODateTime)
    date: Date;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    source?: string;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    referenceNumber?: string;
}

@InputType()
export class UpdateIncomeInput extends PartialType(CreateIncomeInput) {}

@InputType()
export class IncomeFilterInput {
  @IsOptional()
  @IsEnum(IncomeCategory)
  @Field(() => IncomeCategory, { nullable: true })
    category?: IncomeCategory;

  @IsOptional()
  @IsDate()
  @Field(() => GraphQLISODateTime, { nullable: true })
    dateFrom?: Date;

  @IsOptional()
  @IsDate()
  @Field(() => GraphQLISODateTime, { nullable: true })
    dateTo?: Date;
}
