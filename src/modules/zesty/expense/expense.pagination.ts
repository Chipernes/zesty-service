import { Field, ObjectType } from '@nestjs/graphql';
import { PaginationMeta } from '../../../basics/types/pagination.types';
import { Expense } from './expense.entity';

@ObjectType()
export class PaginatedExpenseResponse {
  @Field(() => [Expense])
    items: Expense[];

  @Field(() => PaginationMeta)
    meta: PaginationMeta;
}
