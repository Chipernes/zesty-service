import { InputType, Field, PartialType, Float, GraphQLISODateTime } from '@nestjs/graphql';
import { IsString, IsEnum, IsOptional, IsNumber, IsDate } from 'class-validator';
import { ExpenseCategory } from '../../../basics/enums/common.enums';

@InputType()
export class CreateExpenseInput {
  constructor(props?: Partial<CreateExpenseInput>) {
    Object.assign(this, props || {});
  }

  @IsEnum(ExpenseCategory)
  @Field(() => ExpenseCategory)
    category: ExpenseCategory;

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
    supplier?: string;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    invoiceNumber?: string;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    attachmentUrl?: string;
}

@InputType()
export class UpdateExpenseInput extends PartialType(CreateExpenseInput) {}

@InputType()
export class ExpenseFilterInput {
  @IsOptional()
  @IsEnum(ExpenseCategory)
  @Field(() => ExpenseCategory, { nullable: true })
    category?: ExpenseCategory;

  @IsOptional()
  @IsDate()
  @Field(() => GraphQLISODateTime, { nullable: true })
    dateFrom?: Date;

  @IsOptional()
  @IsDate()
  @Field(() => GraphQLISODateTime, { nullable: true })
    dateTo?: Date;
}
