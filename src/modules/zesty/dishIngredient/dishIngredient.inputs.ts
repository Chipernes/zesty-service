import { InputType, Field, Float, PartialType } from '@nestjs/graphql';
import { IsString, IsNumber } from 'class-validator';

@InputType()
export class CreateDishIngredientInput {
  @IsString()
  @Field(() => String)
    dish: string;

  @IsString()
  @Field(() => String)
    ingredient: string;

  @IsNumber()
  @Field(() => Float)
    quantity: number;
}

@InputType()
export class UpdateDishIngredientInput extends PartialType(CreateDishIngredientInput) {}
