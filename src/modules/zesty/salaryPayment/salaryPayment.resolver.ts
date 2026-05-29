import { UseGuards } from '@nestjs/common';
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UserRole } from '../../../basics/enums/common.enums';
import { PaginationInput } from '../../../basics/types/pagination.types';
import { IpRestricted } from '../../auth/decorators/ip-restricted.decorator';
import { Roles } from '../../auth/decorators/roles.decorator';
import { GqlJwtGuard } from '../../auth/guards/gql-jwt-quard/gql-jwt.guard';
import { RolesGuard } from '../../auth/guards/roles/roles.guard';
import { SalaryPayment } from './salaryPayment.entity';
import { CreateSalaryPaymentInput, UpdateSalaryPaymentInput, SalaryPaymentFilterInput } from './salaryPayment.inputs';
import { PaginatedSalaryPaymentResponse } from './salaryPayment.pagination';
import { SalaryPaymentService } from './salaryPayment.service';

@Resolver(() => SalaryPayment)
@IpRestricted()
export class SalaryPaymentResolver {
  constructor(private readonly salaryPaymentService: SalaryPaymentService) {}

  @Mutation(() => SalaryPayment)
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  createSalaryPayment(
    @Args('createSalaryPaymentInput') createSalaryPaymentInput: CreateSalaryPaymentInput,
  ): Promise<SalaryPayment> {
    return this.salaryPaymentService.create(createSalaryPaymentInput);
  }

  @Query(() => [SalaryPayment])
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  findAllSalaryPayments(
    @Args('filter', { nullable: true }) filter?: SalaryPaymentFilterInput,
  ): Promise<SalaryPayment[]> {
    return this.salaryPaymentService.findAll(filter);
  }

  @Query(() => PaginatedSalaryPaymentResponse)
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  findAllSalaryPaymentsPaginated(
    @Args('filter', { nullable: true }) filter?: SalaryPaymentFilterInput,
      @Args('pagination', { nullable: true }) pagination?: PaginationInput,
  ): Promise<PaginatedSalaryPaymentResponse> {
    return this.salaryPaymentService.findAllPaginated(filter, pagination || { page: 1, limit: 20 });
  }

  @Query(() => SalaryPayment)
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  findOneSalaryPayment(
    @Args('id', { type: () => String }) id: string,
  ): Promise<SalaryPayment> {
    return this.salaryPaymentService.findOne(id);
  }

  @Query(() => [SalaryPayment])
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  findSalaryPaymentsByStaff(
    @Args('staffId', { type: () => String }) staffId: string,
  ): Promise<SalaryPayment[]> {
    return this.salaryPaymentService.findByStaff(staffId);
  }

  @Mutation(() => SalaryPayment)
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  updateSalaryPayment(
    @Args('id', { type: () => String }) id: string,
      @Args('updateSalaryPaymentInput') updateSalaryPaymentInput: UpdateSalaryPaymentInput,
  ): Promise<SalaryPayment> {
    return this.salaryPaymentService.update(id, updateSalaryPaymentInput);
  }

  @Mutation(() => SalaryPayment)
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  markSalaryPaymentAsPaid(
    @Args('id', { type: () => String }) id: string,
  ): Promise<SalaryPayment> {
    return this.salaryPaymentService.markAsPaid(id);
  }

  @Mutation(() => SalaryPayment)
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  removeSalaryPayment(
    @Args('id', { type: () => String }) id: string,
  ): Promise<SalaryPayment> {
    return this.salaryPaymentService.remove(id);
  }
}
