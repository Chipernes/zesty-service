import { Field, InputType, Int, ObjectType } from '@nestjs/graphql';
import { IsNumber, IsOptional, Min } from 'class-validator';

@InputType()
export class PaginationInput {
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Field(() => Int, { nullable: true, defaultValue: 1 })
    page?: number = 1;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Field(() => Int, { nullable: true, defaultValue: 20 })
    limit?: number = 20;
}

@ObjectType()
export class PaginationMeta {
  @Field(() => Int)
    total: number;

  @Field(() => Int)
    page: number;

  @Field(() => Int)
    limit: number;

  @Field(() => Int)
    totalPages: number;

  @Field(() => Boolean)
    hasNextPage: boolean;

  @Field(() => Boolean)
    hasPrevPage: boolean;
}

export const createPaginationMeta = (
  total: number,
  page: number,
  limit: number,
): PaginationMeta => {
  const totalPages = Math.ceil(total / limit);
  return {
    total,
    page,
    limit,
    totalPages,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
};
