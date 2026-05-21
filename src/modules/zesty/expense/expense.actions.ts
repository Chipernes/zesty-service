import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ExpenseCategory } from '../../../basics/enums/common.enums';
import { createPaginationMeta, PaginationInput } from '../../../basics/types/pagination.types';
import { Expense } from './expense.entity';
import { CreateExpenseInput, UpdateExpenseInput, ExpenseFilterInput } from './expense.inputs';
import { PaginatedExpenseResponse } from './expense.pagination';

const expenseCategoryLabels: Record<ExpenseCategory, string> = {
  [ExpenseCategory.RENT]: 'Оренда',
  [ExpenseCategory.UTILITIES]: 'Комунальні',
  [ExpenseCategory.INGREDIENTS]: 'Продукти',
  [ExpenseCategory.MARKETING]: 'Маркетинг',
  [ExpenseCategory.EQUIPMENT_MAINTENANCE]: 'Обладнання',
  [ExpenseCategory.SALARIES]: 'Зарплати',
  [ExpenseCategory.OTHER]: 'Інше',
};

@Injectable()
export class ExpenseActions {
  constructor(
    @InjectModel(Expense.name)
    private readonly expenseModel: Model<Expense>,
  ) {}

  async saveNewExpenseToDb(createExpenseInput: CreateExpenseInput): Promise<Expense> {
    try {
      const expense = await this.expenseModel.create({
        ...createExpenseInput,
        created: new Date(),
        updated: new Date(),
      });

      return expense;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: 'Unable to create the expense record',
          name: 'saveNewExpenseToDb',
          originalError: error,
          params: createExpenseInput,
        },
        'saveNewExpenseToDb',
      );
    }
  }

  async findAllExpenses(filter?: ExpenseFilterInput): Promise<Expense[]> {
    const query: Record<string, unknown> = {};

    if (filter?.category) {
      query.category = filter.category;
    }

    if (filter?.dateFrom || filter?.dateTo) {
      query.date = {};
      if (filter.dateFrom) {
        (query.date as Record<string, Date>).$gte = filter.dateFrom;
      }
      if (filter.dateTo) {
        (query.date as Record<string, Date>).$lte = filter.dateTo;
      }
    }

    const expenseList = await this.expenseModel
      .find(query)
      .sort({ date: -1 })
      .exec();

    return expenseList || [];
  }

  async findAllExpensesPaginated(
    filter: ExpenseFilterInput | undefined,
    pagination: PaginationInput,
  ): Promise<PaginatedExpenseResponse> {
    const { page = 1, limit = 20 } = pagination;
    const skip = (page - 1) * limit;

    const query: Record<string, unknown> = {};

    if (filter?.category) {
      query.category = filter.category;
    }

    if (filter?.dateFrom || filter?.dateTo) {
      query.date = {};
      if (filter.dateFrom) {
        (query.date as Record<string, Date>).$gte = filter.dateFrom;
      }
      if (filter.dateTo) {
        (query.date as Record<string, Date>).$lte = filter.dateTo;
      }
    }

    const now = new Date();
    const startOfMonth = new Date(Date.UTC(now.getFullYear(), now.getMonth(), 1, 0, 0, 0));
    const endOfMonth = new Date(Date.UTC(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59));

    const [items, total, monthlyStats] = await Promise.all([
      this.expenseModel
        .find(query)
        .sort({ date: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),
      this.expenseModel.countDocuments(query).exec(),
      this.expenseModel.aggregate([
        {
          $match: {
            date: { $gte: startOfMonth, $lte: endOfMonth },
          },
        },
        {
          $group: {
            _id: '$category',
            total: { $sum: '$amount' },
          },
        },
        {
          $sort: { total: -1 },
        },
      ]).exec(),
    ]);

    const thisMonthTotal = monthlyStats.reduce((sum, cat) => sum + cat.total, 0);
    const topCategoryKey = monthlyStats.length > 0 ? monthlyStats[0]._id : null;
    const topCategory = topCategoryKey ? (expenseCategoryLabels[topCategoryKey as ExpenseCategory] || topCategoryKey) : '-';

    return {
      items: items || [],
      meta: createPaginationMeta(total, page, limit),
      stats: {
        thisMonthTotal,
        topCategory,
      },
    };
  }

  async findExpenseById(id: string): Promise<Expense> {
    const expense = await this.expenseModel
      .findOne({ _id: id })
      .exec();

    if (!expense) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find expense by id: ${id}`,
          name: 'findExpenseById',
          params: id,
        },
        'findExpenseById',
      );
    }

    return expense;
  }

  async updateExpenseById(id: string, updateExpenseInput: UpdateExpenseInput): Promise<Expense> {
    try {
      const updatedExpense = await this.expenseModel.findOneAndUpdate(
        { _id: id },
        {
          ...updateExpenseInput,
          updated: new Date(),
        },
        { new: true },
      ).exec();

      if (!updatedExpense) {
        throw new NotFoundException(
          {
            code: 204,
            message: `Unable to find expense by id: ${id}`,
            name: 'updateExpenseById',
            params: id,
          },
          'updateExpenseById',
        );
      }

      return updatedExpense;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: `Cannot find and update the expense by id: ${id}`,
          name: 'updateExpenseById',
          params: { id, updateExpenseInput },
        },
        'updateExpenseById',
      );
    }
  }

  async removeExpenseById(id: string): Promise<Expense> {
    const deletedExpense = await this.expenseModel.findOneAndDelete(
      { _id: id },
    ).exec();

    if (!deletedExpense) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find expense by id: ${id}`,
          name: 'removeExpenseById',
          params: id,
        },
        'removeExpenseById',
      );
    }

    return deletedExpense;
  }

  async getExpensesByDateRange(startDate: Date, endDate: Date): Promise<Expense[]> {
    return this.expenseModel
      .find({
        date: {
          $gte: startDate,
          $lte: endDate,
        },
      })
      .sort({ date: -1 })
      .exec();
  }

  async getTotalExpensesByCategory(startDate: Date, endDate: Date): Promise<{ category: string; total: number }[]> {
    const result = await this.expenseModel.aggregate([
      {
        $match: {
          date: { $gte: startDate, $lte: endDate },
        },
      },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
        },
      },
      {
        $project: {
          category: '$_id',
          total: 1,
          _id: 0,
        },
      },
    ]).exec();

    return result;
  }
}
