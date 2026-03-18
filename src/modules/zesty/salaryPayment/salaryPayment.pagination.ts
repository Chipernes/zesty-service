import { Field, ObjectType } from '@nestjs/graphql';
import { PaginationMeta } from '../../../basics/types/pagination.types';
import { SalaryPayment } from './salaryPayment.entity';

@ObjectType()
export class PaginatedSalaryPaymentResponse {
  @Field(() => [SalaryPayment])
    items: SalaryPayment[];

  @Field(() => PaginationMeta)
    meta: PaginationMeta;
}
