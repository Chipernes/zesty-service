import { Field, Float, ObjectType } from '@nestjs/graphql';
import { PaginationMeta } from '../../../basics/types/pagination.types';
import { Income } from './income.entity';

@ObjectType()
export class IncomeStats {
  @Field(() => Float)
    thisMonthTotal: number;

  @Field(() => String)
    topCategory: string;
}

@ObjectType()
export class PaginatedIncomeResponse {
  @Field(() => [Income])
    items: Income[];

  @Field(() => PaginationMeta)
    meta: PaginationMeta;

  @Field(() => IncomeStats)
    stats: IncomeStats;
}
