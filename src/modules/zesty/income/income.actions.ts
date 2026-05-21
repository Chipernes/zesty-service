import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IncomeCategory } from '../../../basics/enums/common.enums';
import { createPaginationMeta, PaginationInput } from '../../../basics/types/pagination.types';
import { Income } from './income.entity';
import { CreateIncomeInput, UpdateIncomeInput, IncomeFilterInput } from './income.inputs';
import { PaginatedIncomeResponse } from './income.pagination';

const incomeCategoryLabels: Record<IncomeCategory, string> = {
  [IncomeCategory.SALES]: 'Продажі',
  [IncomeCategory.CATERING]: 'Кейтеринг',
  [IncomeCategory.EVENTS]: 'Заходи',
  [IncomeCategory.OTHER]: 'Інше',
};

@Injectable()
export class IncomeActions {
  constructor(
    @InjectModel(Income.name)
    private readonly incomeModel: Model<Income>,
  ) {}

  async saveNewIncomeToDb(createIncomeInput: CreateIncomeInput): Promise<Income> {
    try {
      const income = await this.incomeModel.create({
        ...createIncomeInput,
        created: new Date(),
        updated: new Date(),
      });

      return income;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: 'Unable to create the income record',
          name: 'saveNewIncomeToDb',
          originalError: error,
          params: createIncomeInput,
        },
        'saveNewIncomeToDb',
      );
    }
  }

  async findAllIncomes(filter?: IncomeFilterInput): Promise<Income[]> {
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

    const incomeList = await this.incomeModel
      .find(query)
      .sort({ date: -1 })
      .exec();

    return incomeList || [];
  }

  async findAllIncomesPaginated(
    filter: IncomeFilterInput | undefined,
    pagination: PaginationInput,
  ): Promise<PaginatedIncomeResponse> {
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
      this.incomeModel
        .find(query)
        .sort({ date: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),
      this.incomeModel.countDocuments(query).exec(),
      this.incomeModel.aggregate([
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
    const topCategory = topCategoryKey ? (incomeCategoryLabels[topCategoryKey as IncomeCategory] || topCategoryKey) : '-';

    return {
      items: items || [],
      meta: createPaginationMeta(total, page, limit),
      stats: {
        thisMonthTotal,
        topCategory,
      },
    };
  }

  async findIncomeById(id: string): Promise<Income> {
    const income = await this.incomeModel
      .findOne({ _id: id })
      .exec();

    if (!income) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find income by id: ${id}`,
          name: 'findIncomeById',
          params: id,
        },
        'findIncomeById',
      );
    }

    return income;
  }

  async updateIncomeById(id: string, updateIncomeInput: UpdateIncomeInput): Promise<Income> {
    try {
      const updatedIncome = await this.incomeModel.findOneAndUpdate(
        { _id: id },
        {
          ...updateIncomeInput,
          updated: new Date(),
        },
        { new: true },
      ).exec();

      if (!updatedIncome) {
        throw new NotFoundException(
          {
            code: 204,
            message: `Unable to find income by id: ${id}`,
            name: 'updateIncomeById',
            params: id,
          },
          'updateIncomeById',
        );
      }

      return updatedIncome;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: `Cannot find and update the income by id: ${id}`,
          name: 'updateIncomeById',
          params: { id, updateIncomeInput },
        },
        'updateIncomeById',
      );
    }
  }

  async removeIncomeById(id: string): Promise<Income> {
    const deletedIncome = await this.incomeModel.findOneAndDelete(
      { _id: id },
    ).exec();

    if (!deletedIncome) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find income by id: ${id}`,
          name: 'removeIncomeById',
          params: id,
        },
        'removeIncomeById',
      );
    }

    return deletedIncome;
  }

  async getIncomesByDateRange(startDate: Date, endDate: Date): Promise<Income[]> {
    return this.incomeModel
      .find({
        date: {
          $gte: startDate,
          $lte: endDate,
        },
      })
      .sort({ date: -1 })
      .exec();
  }

  async getTotalIncomesByCategory(startDate: Date, endDate: Date): Promise<{ category: string; total: number }[]> {
    const result = await this.incomeModel.aggregate([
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
