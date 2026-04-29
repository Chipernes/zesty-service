import { InputType, Field, Float, PartialType } from '@nestjs/graphql';
import { IsString, IsEnum, IsNumber, IsBoolean, IsOptional, IsDate } from 'class-validator';
import { IngredientUnit } from '../../../basics/enums/common.enums';

@InputType()
export class CreateIngredientInput {
  constructor(props?: Partial<CreateIngredientInput>) {
    Object.assign(this, props || {});
  }

  @IsString()
  @Field(() => String)
    title: string;

  @IsEnum(IngredientUnit)
  @Field(() => IngredientUnit)
    unit: IngredientUnit;

  @IsNumber()
  @Field(() => Float)
    stock: number;

  @IsOptional()
  @IsNumber()
  @Field(() => Float, { nullable: true })
    minStockLevel?: number;

  @IsOptional()
  @IsNumber()
  @Field(() => Float, { nullable: true })
    costPerUnit?: number;

  @IsBoolean()
  @Field(() => Boolean)
    isAllergic: boolean;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    photo?: string;

  @IsOptional()
  @IsDate()
  @Field(() => Date, { nullable: true })
    receivedDate?: Date;

  @IsOptional()
  @IsDate()
  @Field(() => Date, { nullable: true })
    expiryDate?: Date;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    storageConditions?: string;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    supplier?: string;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    batchNote?: string;

  @IsOptional()
  @IsDate()
  @Field(() => Date, { nullable: true })
    created?: Date;

  @IsOptional()
  @IsDate()
  @Field(() => Date, { nullable: true })
    updated?: Date;
}

@InputType()
export class UpdateIngredientInput extends PartialType(CreateIngredientInput) {}
