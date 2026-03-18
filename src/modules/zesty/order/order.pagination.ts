import { Field, ObjectType } from '@nestjs/graphql';
import { PaginationMeta } from '../../../basics/types/pagination.types';
import { Order } from './order.entity';

@ObjectType()
export class PaginatedOrderResponse {
  @Field(() => [Order])
    items: Order[];

  @Field(() => PaginationMeta)
    meta: PaginationMeta;
}
