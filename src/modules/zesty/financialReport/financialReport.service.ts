import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { OrderStatus, PaymentStatus, ExpenseCategory } from '../../../basics/enums/common.enums';
import { Expense } from '../expense/expense.entity';
import { Order } from '../order/order.entity';
import { SalaryPayment } from '../salaryPayment/salaryPayment.entity';
import { Staff } from '../staff/staff.entity';
import {
  ProfitLossReport,
  MonthlyFinancialSummary,
  SalaryReportItem,
  ExpenseByCategory,
  FinancialDashboard,
  DailyRevenueItem,
} from './financialReport.types';

@Injectable()
export class FinancialReportService {
  constructor(
    @InjectModel(Order.name)
    private readonly orderModel: Model<Order>,
    @InjectModel(Expense.name)
    private readonly expenseModel: Model<Expense>,
    @InjectModel(SalaryPayment.name)
    private readonly salaryPaymentModel: Model<SalaryPayment>,
    @InjectModel(Staff.name)
    private readonly staffModel: Model<Staff>,
  ) {}

  async getProfitLossReport(periodStart: Date, periodEnd: Date): Promise<ProfitLossReport> {
    const [revenue, expenses, salaries, expensesByCategory] = await Promise.all([
      this.getTotalRevenue(periodStart, periodEnd),
      this.getTotalExpenses(periodStart, periodEnd),
      this.getTotalSalaries(periodStart, periodEnd),
      this.getExpensesByCategory(periodStart, periodEnd),
    ]);

    const grossProfit = revenue - expenses;
    const netProfit = grossProfit - salaries;

    return {
      totalRevenue: revenue,
      totalExpenses: expenses,
      totalSalaries: salaries,
      grossProfit,
      netProfit,
      expensesByCategory,
      periodStart,
      periodEnd,
    };
  }

  async getMonthlyFinancialSummary(year: number): Promise<MonthlyFinancialSummary[]> {
    const monthNames = [
      'Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень',
      'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень',
    ];

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    // Show months only up to current month for current year, or all 12 for past years
    const maxMonth = year < currentYear ? 11 : currentMonth;
    const months = Array.from({ length: maxMonth + 1 }, (_, i) => i);

    const summaries = await Promise.all(
      months.map(async (month) => {
        const startDate = new Date(year, month, 1);
        const endDate = new Date(year, month + 1, 0, 23, 59, 59);

        const [revenue, expenses, salaries] = await Promise.all([
          this.getTotalRevenue(startDate, endDate),
          this.getTotalExpenses(startDate, endDate),
          this.getTotalSalaries(startDate, endDate),
        ]);

        const netProfit = revenue - expenses - salaries;
        const profitMargin = revenue > 0 ? (netProfit / revenue) * 100 : 0;

        return {
          year,
          month: month + 1,
          monthName: monthNames[month],
          totalRevenue: revenue,
          totalExpenses: expenses,
          totalSalaries: salaries,
          netProfit,
          profitMargin,
        };
      }),
    );

    return summaries;
  }

  async getSalaryReport(periodStart: Date, periodEnd: Date): Promise<SalaryReportItem[]> {
    const result = await this.salaryPaymentModel.aggregate([
      {
        $match: {
          status: PaymentStatus.PAID,
          paidAt: { $gte: periodStart, $lte: periodEnd },
        },
      },
      {
        $group: {
          _id: '$staff',
          totalPaid: { $sum: '$totalAmount' },
          totalBonuses: { $sum: '$bonuses' },
          totalDeductions: { $sum: '$deductions' },
          paymentsCount: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: 'staffs',
          localField: '_id',
          foreignField: '_id',
          as: 'staffData',
        },
      },
      {
        $unwind: '$staffData',
      },
      {
        $project: {
          staff: '$staffData',
          totalPaid: 1,
          totalBonuses: 1,
          totalDeductions: 1,
          paymentsCount: 1,
          _id: 0,
        },
      },
      {
        $sort: { totalPaid: -1 },
      },
    ]).exec();

    return result;
  }

  async getExpensesByCategory(periodStart: Date, periodEnd: Date): Promise<ExpenseByCategory[]> {
    const result = await this.expenseModel.aggregate([
      {
        $match: {
          date: { $gte: periodStart, $lte: periodEnd },
        },
      },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
        },
      },
    ]).exec();

    const totalExpenses = result.reduce((sum, item) => sum + item.total, 0);

    return result.map((item) => ({
      category: item._id as ExpenseCategory,
      total: item.total,
      percentage: totalExpenses > 0 ? (item.total / totalExpenses) * 100 : 0,
    }));
  }

  async getFinancialDashboard(periodStart: Date, periodEnd: Date): Promise<FinancialDashboard> {
    const [revenue, expenses, salaries, ordersData, pendingData] = await Promise.all([
      this.getTotalRevenue(periodStart, periodEnd),
      this.getTotalExpenses(periodStart, periodEnd),
      this.getTotalSalaries(periodStart, periodEnd),
      this.getOrdersStats(periodStart, periodEnd),
      this.getPendingPaymentsStats(),
    ]);

    const netProfit = revenue - expenses - salaries;

    return {
      totalRevenue: revenue,
      totalExpenses: expenses,
      totalSalaries: salaries,
      netProfit,
      totalOrders: ordersData.count,
      averageOrderValue: ordersData.average,
      pendingPayments: pendingData.count,
      pendingPaymentsAmount: pendingData.amount,
    };
  }

  async getDailyRevenue(periodStart: Date, periodEnd: Date): Promise<DailyRevenueItem[]> {
    const revenueData = await this.orderModel.aggregate([
      {
        $match: {
          status: OrderStatus.COMPLETED,
          completed: { $gte: periodStart, $lte: periodEnd },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$completed' },
          },
          revenue: { $sum: '$totalPrice' },
          ordersCount: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]).exec();

    const expenseData = await this.expenseModel.aggregate([
      {
        $match: {
          date: { $gte: periodStart, $lte: periodEnd },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$date' },
          },
          expenses: { $sum: '$amount' },
        },
      },
    ]).exec();

    const expenseMap = new Map(expenseData.map((e) => [e._id, e.expenses]));

    return revenueData.map((item) => ({
      date: item._id,
      revenue: item.revenue,
      expenses: expenseMap.get(item._id) || 0,
      ordersCount: item.ordersCount,
    }));
  }

  private async getTotalRevenue(periodStart: Date, periodEnd: Date): Promise<number> {
    const result = await this.orderModel.aggregate([
      {
        $match: {
          status: OrderStatus.COMPLETED,
          completed: { $gte: periodStart, $lte: periodEnd },
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$totalPrice' },
        },
      },
    ]).exec();

    return result[0]?.total || 0;
  }

  private async getTotalExpenses(periodStart: Date, periodEnd: Date): Promise<number> {
    const result = await this.expenseModel.aggregate([
      {
        $match: {
          date: { $gte: periodStart, $lte: periodEnd },
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$amount' },
        },
      },
    ]).exec();

    return result[0]?.total || 0;
  }

  private async getTotalSalaries(periodStart: Date, periodEnd: Date): Promise<number> {
    const result = await this.salaryPaymentModel.aggregate([
      {
        $match: {
          status: PaymentStatus.PAID,
          paidAt: { $gte: periodStart, $lte: periodEnd },
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$totalAmount' },
        },
      },
    ]).exec();

    return result[0]?.total || 0;
  }

  private async getOrdersStats(periodStart: Date, periodEnd: Date): Promise<{ count: number; average: number }> {
    const result = await this.orderModel.aggregate([
      {
        $match: {
          status: OrderStatus.COMPLETED,
          completed: { $gte: periodStart, $lte: periodEnd },
        },
      },
      {
        $group: {
          _id: null,
          count: { $sum: 1 },
          totalRevenue: { $sum: '$totalPrice' },
        },
      },
    ]).exec();

    const count = result[0]?.count || 0;
    const totalRevenue = result[0]?.totalRevenue || 0;

    return {
      count,
      average: count > 0 ? totalRevenue / count : 0,
    };
  }

  private async getPendingPaymentsStats(): Promise<{ count: number; amount: number }> {
    const result = await this.salaryPaymentModel.aggregate([
      {
        $match: {
          status: PaymentStatus.PENDING,
        },
      },
      {
        $group: {
          _id: null,
          count: { $sum: 1 },
          amount: { $sum: '$totalAmount' },
        },
      },
    ]).exec();

    return {
      count: result[0]?.count || 0,
      amount: result[0]?.amount || 0,
    };
  }
}
