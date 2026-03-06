import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Expense } from './expense.entity';
import { CreateExpenseInput, UpdateExpenseInput, ExpenseFilterInput } from './expense.inputs';
import { ExpenseService } from './expense.service';
import { GqlJwtGuard } from '../../auth/guards/gql-jwt-quard/gql-jwt.guard';
import { RolesGuard } from '../../auth/guards/roles/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { UserRole } from '../../../basics/enums/common.enums';

@Resolver(() => Expense)
export class ExpenseResolver {
  constructor(private readonly expenseService: ExpenseService) {}

  @Mutation(() => Expense)
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  createExpense(
    @Args('createExpenseInput') createExpenseInput: CreateExpenseInput,
  ): Promise<Expense> {
    return this.expenseService.create(createExpenseInput);
  }

  @Query(() => [Expense])
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  findAllExpenses(
    @Args('filter', { nullable: true }) filter?: ExpenseFilterInput,
  ): Promise<Expense[]> {
    return this.expenseService.findAll(filter);
  }

  @Query(() => Expense)
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  findOneExpense(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Expense> {
    return this.expenseService.findOne(id);
  }

  @Mutation(() => Expense)
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  updateExpense(
    @Args('id', { type: () => String }) id: string,
    @Args('updateExpenseInput') updateExpenseInput: UpdateExpenseInput,
  ): Promise<Expense> {
    return this.expenseService.update(id, updateExpenseInput);
  }

  @Mutation(() => Expense)
  @UseGuards(GqlJwtGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  removeExpense(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Expense> {
    return this.expenseService.remove(id);
  }
}
