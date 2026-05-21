import { Injectable } from '@nestjs/common';
import { PaginationInput } from '../../../basics/types/pagination.types';
import { IncomeActions } from './income.actions';
import { Income } from './income.entity';
import { CreateIncomeInput, UpdateIncomeInput, IncomeFilterInput } from './income.inputs';
import { PaginatedIncomeResponse } from './income.pagination';

@Injectable()
export class IncomeService {
  constructor(
    private readonly actions: IncomeActions,
  ) {}

  async create(createIncomeInput: CreateIncomeInput): Promise<Income> {
    const createdIncome = await this.actions.saveNewIncomeToDb(createIncomeInput);
    return createdIncome;
  }

  async findAll(filter?: IncomeFilterInput): Promise<Income[]> {
    const allIncomes = await this.actions.findAllIncomes(filter);
    return allIncomes;
  }

  async findAllPaginated(
    filter: IncomeFilterInput | undefined,
    pagination: PaginationInput,
  ): Promise<PaginatedIncomeResponse> {
    return this.actions.findAllIncomesPaginated(filter, pagination);
  }

  async findOne(id: string): Promise<Income> {
    const income = await this.actions.findIncomeById(id);
    return income;
  }

  async update(id: string, updateIncomeInput: UpdateIncomeInput): Promise<Income> {
    const income = await this.actions.updateIncomeById(id, updateIncomeInput);
    return income;
  }

  async remove(id: string): Promise<Income> {
    const income = await this.actions.removeIncomeById(id);
    return income;
  }

  async getByDateRange(startDate: Date, endDate: Date): Promise<Income[]> {
    return this.actions.getIncomesByDateRange(startDate, endDate);
  }

  async getTotalByCategory(startDate: Date, endDate: Date): Promise<{ category: string; total: number }[]> {
    return this.actions.getTotalIncomesByCategory(startDate, endDate);
  }
}
