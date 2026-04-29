import { InputType, Field, Float, PartialType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsString, IsNumber, IsOptional, ValidateIf, IsArray } from 'class-validator';

@InputType()
export class CreateDishIngredientInput {
  @IsString()
  @Field(() => String)
    dish: string;

  @IsOptional()
  @IsString()
  @ValidateIf((o) => !o.semiFinishedProduct)
  @Field(() => String, { nullable: true })
    ingredient?: string;

  @IsOptional()
  @IsString()
  @ValidateIf((o) => !o.ingredient)
  @Field(() => String, { nullable: true })
    semiFinishedProduct?: string;

  @IsNumber()
  @Field(() => Float)
    quantity: number;
}

@InputType()
export class UpdateDishIngredientInput extends PartialType(CreateDishIngredientInput) {}

@InputType()
export class DishIngredientItemInput {
  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    ingredient?: string;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    semiFinishedProduct?: string;

  @IsNumber()
  @Field(() => Float)
    quantity: number;
}

@InputType()
export class SetDishIngredientsInput {
  @IsString()
  @Field(() => String)
    dishId: string;

  @IsArray()
  @Type(() => DishIngredientItemInput)
  @Field(() => [DishIngredientItemInput])
    ingredients: DishIngredientItemInput[];
}
