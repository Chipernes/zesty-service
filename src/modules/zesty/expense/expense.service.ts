import { Injectable } from '@nestjs/common';
import { PaginationInput } from '../../../basics/types/pagination.types';
import { ExpenseActions } from './expense.actions';
import { Expense } from './expense.entity';
import { CreateExpenseInput, UpdateExpenseInput, ExpenseFilterInput } from './expense.inputs';
import { PaginatedExpenseResponse } from './expense.pagination';

@Injectable()
export class ExpenseService {
  constructor(
    private readonly actions: ExpenseActions,
  ) {}

  async create(createExpenseInput: CreateExpenseInput): Promise<Expense> {
    const createdExpense = await this.actions.saveNewExpenseToDb(createExpenseInput);
    return createdExpense;
  }

  async findAll(filter?: ExpenseFilterInput): Promise<Expense[]> {
    const allExpenses = await this.actions.findAllExpenses(filter);
    return allExpenses;
  }

  async findAllPaginated(
    filter: ExpenseFilterInput | undefined,
    pagination: PaginationInput,
  ): Promise<PaginatedExpenseResponse> {
    return this.actions.findAllExpensesPaginated(filter, pagination);
  }

  async findOne(id: string): Promise<Expense> {
    const expense = await this.actions.findExpenseById(id);
    return expense;
  }

  async update(id: string, updateExpenseInput: UpdateExpenseInput): Promise<Expense> {
    const expense = await this.actions.updateExpenseById(id, updateExpenseInput);
    return expense;
  }

  async remove(id: string): Promise<Expense> {
    const expense = await this.actions.removeExpenseById(id);
    return expense;
  }

  async getByDateRange(startDate: Date, endDate: Date): Promise<Expense[]> {
    return this.actions.getExpensesByDateRange(startDate, endDate);
  }

  async getTotalByCategory(startDate: Date, endDate: Date): Promise<{ category: string; total: number }[]> {
    return this.actions.getTotalExpensesByCategory(startDate, endDate);
  }
}
