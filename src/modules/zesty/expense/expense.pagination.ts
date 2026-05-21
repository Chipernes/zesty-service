import { Field, Float, ObjectType } from '@nestjs/graphql';
import { PaginationMeta } from '../../../basics/types/pagination.types';
import { Expense } from './expense.entity';

@ObjectType()
export class ExpenseStats {
  @Field(() => Float)
    thisMonthTotal: number;

  @Field(() => String)
    topCategory: string;
}

@ObjectType()
export class PaginatedExpenseResponse {
  @Field(() => [Expense])
    items: Expense[];

  @Field(() => PaginationMeta)
    meta: PaginationMeta;

  @Field(() => ExpenseStats)
    stats: ExpenseStats;
}
