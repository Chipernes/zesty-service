import { UseGuards } from '@nestjs/common';
import { Resolver, Query, Args, Int, GraphQLISODateTime } from '@nestjs/graphql';
import { UserRole } from '../../../basics/enums/common.enums';
import { IpRestricted } from '../../auth/decorators/ip-restricted.decorator';
import { Roles } from '../../auth/decorators/roles.decorator';
import { GqlJwtGuard } from '../../auth/guards/gql-jwt-quard/gql-jwt.guard';
import { RolesGuard } from '../../auth/guards/roles/roles.guard';
import { FinancialReportService } from './financialReport.service';
import {
  ProfitLossReport,
  MonthlyFinancialSummary,
  SalaryReportItem,
  ExpenseByCategory,
  FinancialDashboard,
  DailyRevenueItem,
} from './financialReport.types';

@Resolver()
@IpRestricted()
export class FinancialReportResolver {
  constructor(private readonly financialReportService: FinancialReportService) {}

  @Query(() => ProfitLossReport)
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  getProfitLossReport(
    @Args('periodStart', { type: () => GraphQLISODateTime }) periodStart: Date,
      @Args('periodEnd', { type: () => GraphQLISODateTime }) periodEnd: Date,
  ): Promise<ProfitLossReport> {
    return this.financialReportService.getProfitLossReport(periodStart, periodEnd);
  }

  @Query(() => [MonthlyFinancialSummary])
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  getMonthlyFinancialSummary(
    @Args('year', { type: () => Int }) year: number,
  ): Promise<MonthlyFinancialSummary[]> {
    return this.financialReportService.getMonthlyFinancialSummary(year);
  }

  @Query(() => [SalaryReportItem])
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  getSalaryReport(
    @Args('periodStart', { type: () => GraphQLISODateTime }) periodStart: Date,
      @Args('periodEnd', { type: () => GraphQLISODateTime }) periodEnd: Date,
  ): Promise<SalaryReportItem[]> {
    return this.financialReportService.getSalaryReport(periodStart, periodEnd);
  }

  @Query(() => [ExpenseByCategory])
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  getExpensesByCategory(
    @Args('periodStart', { type: () => GraphQLISODateTime }) periodStart: Date,
      @Args('periodEnd', { type: () => GraphQLISODateTime }) periodEnd: Date,
  ): Promise<ExpenseByCategory[]> {
    return this.financialReportService.getExpensesByCategory(periodStart, periodEnd);
  }

  @Query(() => FinancialDashboard)
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  getFinancialDashboard(
    @Args('periodStart', { type: () => GraphQLISODateTime }) periodStart: Date,
      @Args('periodEnd', { type: () => GraphQLISODateTime }) periodEnd: Date,
  ): Promise<FinancialDashboard> {
    return this.financialReportService.getFinancialDashboard(periodStart, periodEnd);
  }

  @Query(() => [DailyRevenueItem])
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  getDailyRevenue(
    @Args('periodStart', { type: () => GraphQLISODateTime }) periodStart: Date,
      @Args('periodEnd', { type: () => GraphQLISODateTime }) periodEnd: Date,
  ): Promise<DailyRevenueItem[]> {
    return this.financialReportService.getDailyRevenue(periodStart, periodEnd);
  }
}
