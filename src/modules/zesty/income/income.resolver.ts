import { UseGuards } from '@nestjs/common';
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UserRole } from '../../../basics/enums/common.enums';
import { PaginationInput } from '../../../basics/types/pagination.types';
import { IpRestricted } from '../../auth/decorators/ip-restricted.decorator';
import { Roles } from '../../auth/decorators/roles.decorator';
import { GqlJwtGuard } from '../../auth/guards/gql-jwt-quard/gql-jwt.guard';
import { RolesGuard } from '../../auth/guards/roles/roles.guard';
import { Income } from './income.entity';
import { CreateIncomeInput, UpdateIncomeInput, IncomeFilterInput } from './income.inputs';
import { PaginatedIncomeResponse } from './income.pagination';
import { IncomeService } from './income.service';

@Resolver(() => Income)
@IpRestricted()
export class IncomeResolver {
  constructor(private readonly incomeService: IncomeService) {}

  @Mutation(() => Income)
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  createIncome(
    @Args('createIncomeInput') createIncomeInput: CreateIncomeInput,
  ): Promise<Income> {
    return this.incomeService.create(createIncomeInput);
  }

  @Query(() => [Income])
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  findAllIncomes(
    @Args('filter', { nullable: true }) filter?: IncomeFilterInput,
  ): Promise<Income[]> {
    return this.incomeService.findAll(filter);
  }

  @Query(() => PaginatedIncomeResponse)
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  findAllIncomesPaginated(
    @Args('filter', { nullable: true }) filter?: IncomeFilterInput,
      @Args('pagination', { nullable: true }) pagination?: PaginationInput,
  ): Promise<PaginatedIncomeResponse> {
    return this.incomeService.findAllPaginated(filter, pagination || { page: 1, limit: 20 });
  }

  @Query(() => Income)
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  findOneIncome(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Income> {
    return this.incomeService.findOne(id);
  }

  @Mutation(() => Income)
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  updateIncome(
    @Args('id', { type: () => String }) id: string,
      @Args('updateIncomeInput') updateIncomeInput: UpdateIncomeInput,
  ): Promise<Income> {
    return this.incomeService.update(id, updateIncomeInput);
  }

  @Mutation(() => Income)
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  removeIncome(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Income> {
    return this.incomeService.remove(id);
  }
}
