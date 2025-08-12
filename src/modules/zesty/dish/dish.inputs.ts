import { InputType, Field, PartialType, Float } from '@nestjs/graphql';
import { IsString, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { DishStatus } from '../../../basics/enums/common.enums';

@InputType()
export class CreateDishInput {
  constructor(props?: Partial<CreateDishInput>) {
    Object.assign(this, props || {});
  }

  @IsString()
  @Field(() => String)
    title: string;

  @IsString()
  @Field(() => String)
    menu: string;

  @IsString()
  @Field(() => String)
    description: string;

  @IsNumber()
  @Field(() => Float)
    price: number;

  @IsOptional()
  @IsString()
  @Field(() => String)
    photo: string;

  @IsEnum(DishStatus)
  @Field(() => DishStatus)
    status: DishStatus;
}

@InputType()
export class UpdateDishInput extends PartialType(CreateDishInput) {}
