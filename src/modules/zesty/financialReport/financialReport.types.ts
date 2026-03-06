import { ObjectType, Field, Float, Int, GraphQLISODateTime } from '@nestjs/graphql';
import { ExpenseCategory } from '../../../basics/enums/common.enums';
import { Staff } from '../staff/staff.entity';

@ObjectType()
export class ExpenseByCategory {
  @Field(() => ExpenseCategory)
    category: ExpenseCategory;

  @Field(() => Float)
    total: number;

  @Field(() => Float)
    percentage: number;
}

@ObjectType()
export class MonthlyFinancialSummary {
  @Field(() => Int)
    year: number;

  @Field(() => Int)
    month: number;

  @Field(() => String)
    monthName: string;

  @Field(() => Float)
    totalRevenue: number;

  @Field(() => Float)
    totalExpenses: number;

  @Field(() => Float)
    totalSalaries: number;

  @Field(() => Float)
    netProfit: number;

  @Field(() => Float)
    profitMargin: number;
}

@ObjectType()
export class SalaryReportItem {
  @Field(() => Staff)
    staff: Staff;

  @Field(() => Float)
    totalPaid: number;

  @Field(() => Float)
    totalBonuses: number;

  @Field(() => Float)
    totalDeductions: number;

  @Field(() => Int)
    paymentsCount: number;
}

@ObjectType()
export class ProfitLossReport {
  @Field(() => Float)
    totalRevenue: number;

  @Field(() => Float)
    totalExpenses: number;

  @Field(() => Float)
    totalSalaries: number;

  @Field(() => Float)
    grossProfit: number;

  @Field(() => Float)
    netProfit: number;

  @Field(() => [ExpenseByCategory])
    expensesByCategory: ExpenseByCategory[];

  @Field(() => GraphQLISODateTime)
    periodStart: Date;

  @Field(() => GraphQLISODateTime)
    periodEnd: Date;
}

@ObjectType()
export class DailyRevenueItem {
  @Field(() => String)
    date: string;

  @Field(() => Float)
    revenue: number;

  @Field(() => Float)
    expenses: number;

  @Field(() => Int)
    ordersCount: number;
}

@ObjectType()
export class FinancialDashboard {
  @Field(() => Float)
    totalRevenue: number;

  @Field(() => Float)
    totalExpenses: number;

  @Field(() => Float)
    totalSalaries: number;

  @Field(() => Float)
    netProfit: number;

  @Field(() => Int)
    totalOrders: number;

  @Field(() => Float)
    averageOrderValue: number;

  @Field(() => Int)
    pendingPayments: number;

  @Field(() => Float)
    pendingPaymentsAmount: number;
}
