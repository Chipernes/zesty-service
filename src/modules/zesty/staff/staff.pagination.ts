import { Field, ObjectType } from '@nestjs/graphql';
import { PaginationMeta } from '../../../basics/types/pagination.types';
import { Staff } from './staff.entity';

@ObjectType()
export class PaginatedStaffResponse {
  @Field(() => [Staff])
    items: Staff[];

  @Field(() => PaginationMeta)
    meta: PaginationMeta;
}
