import { InputType, Field, Float, PartialType, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import {
  IsString, IsEnum, IsNumber, IsOptional, IsDate, IsArray, ValidateNested, IsInt,
} from 'class-validator';
import { IngredientUnit } from '../../../basics/enums/common.enums';

@InputType()
export class RecipeItemInput {
  @IsString()
  @Field(() => String)
    ingredient: string;

  @IsNumber()
  @Field(() => Float)
    quantity: number;
}

@InputType()
export class CreateSemiFinishedProductInput {
  constructor(props?: Partial<CreateSemiFinishedProductInput>) {
    Object.assign(this, props || {});
  }

  @IsString()
  @Field(() => String)
    title: string;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    description?: string;

  @IsEnum(IngredientUnit)
  @Field(() => IngredientUnit)
    unit: IngredientUnit;

  @IsNumber()
  @Field(() => Float)
    stock: number;

  @IsOptional()
  @IsDate()
  @Field(() => Date, { nullable: true })
    productionDate?: Date;

  @IsOptional()
  @IsDate()
  @Field(() => Date, { nullable: true })
    expiryDate?: Date;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    storageConditions?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RecipeItemInput)
  @Field(() => [RecipeItemInput], { nullable: true })
    recipe?: RecipeItemInput[];

  @IsOptional()
  @IsNumber()
  @Field(() => Float, { nullable: true })
    outputQuantity?: number;

  @IsOptional()
  @IsNumber()
  @Field(() => Float, { nullable: true })
    shelfLifeHours?: number;

  @IsOptional()
  @IsNumber()
  @Field(() => Float, { nullable: true })
    costPerUnit?: number;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    photo?: string;
}

@InputType()
export class UpdateSemiFinishedProductInput extends PartialType(CreateSemiFinishedProductInput) {}

@InputType()
export class ProduceSemiFinishedProductInput {
  @IsString()
  @Field(() => String)
    semiFinishedProductId: string;

  @IsOptional()
  @IsInt()
  @Field(() => Int, { nullable: true })
    batches?: number;

  @IsOptional()
  @IsNumber()
  @Field(() => Float, { nullable: true })
    shelfLifeHours?: number;
}
