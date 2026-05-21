import { Field, ObjectType } from '@nestjs/graphql';
import { PaginationMeta } from '../../../basics/types/pagination.types';
import { Income } from './income.entity';

@ObjectType()
export class PaginatedIncomeResponse {
  @Field(() => [Income])
    items: Income[];

  @Field(() => PaginationMeta)
    meta: PaginationMeta;
}
