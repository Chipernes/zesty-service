import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongooseModule, getConnectionToken } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import AutoIncrementFactory from 'mongoose-sequence';
import { AIAnalyticsResolver } from './aiAnalytics/aiAnalytics.resolver';
import { AIAnalyticsService } from './aiAnalytics/aiAnalytics.service';
import { DishActions } from './dish/dish.actions';
import { Dish, DishSchema } from './dish/dish.entity';
import { DishResolver } from './dish/dish.resolver';
import { DishService } from './dish/dish.service';
import { DishIngredientActions } from './dishIngredient/dishIngredient.actions';
import { DishIngredient, DishIngredientSchema } from './dishIngredient/dishIngredient.entity';
import { DishIngredientResolver } from './dishIngredient/dishIngredient.resolver';
import { DishIngredientService } from './dishIngredient/dishIngredient.service';
import { ExpenseActions } from './expense/expense.actions';
import { Expense, ExpenseSchema } from './expense/expense.entity';
import { ExpenseResolver } from './expense/expense.resolver';
import { ExpenseService } from './expense/expense.service';
import { FinancialReportResolver } from './financialReport/financialReport.resolver';
import { FinancialReportService } from './financialReport/financialReport.service';
import { IncomeActions } from './income/income.actions';
import { Income, IncomeSchema } from './income/income.entity';
import { IncomeResolver } from './income/income.resolver';
import { IncomeService } from './income/income.service';
import { IngredientActions } from './ingredient/ingredient.actions';
import { Ingredient, IngredientSchema } from './ingredient/ingredient.entity';
import { IngredientResolver } from './ingredient/ingredient.resolver';
import { IngredientService } from './ingredient/ingredient.service';
import { MenuActions } from './menu/menu.actions';
import { Menu, MenuSchema } from './menu/menu.entity';
import { MenuResolver } from './menu/menu.resolver';
import { MenuService } from './menu/menu.service';
import { OrderActions } from './order/order.actions';
import { Order, OrderSchema } from './order/order.entity';
import { OrderResolver } from './order/order.resolver';
import { OrderService } from './order/order.service';
import { OrderDishActions } from './orderDish/orderDish.actions';
import { OrderDish, OrderDishSchema } from './orderDish/orderDish.entity';
import { OrderDishResolver } from './orderDish/orderDish.resolver';
import { OrderDishService } from './orderDish/orderDish.service';
import { ReceiptActions } from './receipt/receipt.actions';
import { Receipt, ReceiptSchema } from './receipt/receipt.entity';
import { ReceiptResolver } from './receipt/receipt.resolver';
import { ReceiptService } from './receipt/receipt.service';
import { SalaryPaymentActions } from './salaryPayment/salaryPayment.actions';
import { SalaryPayment, SalaryPaymentSchema } from './salaryPayment/salaryPayment.entity';
import { SalaryPaymentResolver } from './salaryPayment/salaryPayment.resolver';
import { SalaryPaymentService } from './salaryPayment/salaryPayment.service';
import { SemiFinishedProductActions } from './semiFinishedProduct/semiFinishedProduct.actions';
import { SemiFinishedProduct, SemiFinishedProductSchema } from './semiFinishedProduct/semiFinishedProduct.entity';
import { SemiFinishedProductResolver } from './semiFinishedProduct/semiFinishedProduct.resolver';
import { SemiFinishedProductService } from './semiFinishedProduct/semiFinishedProduct.service';
import { StaffActions } from './staff/staff.actions';
import { Staff, StaffSchema } from './staff/staff.entity';
import { StaffResolver } from './staff/staff.resolver';
import { StaffService } from './staff/staff.service';
import { StockResolver } from './stock/stock.resolver';
import { StockService } from './stock/stock.service';
import { TableActions } from './table/table.actions';
import { Table, TableSchema } from './table/table.entity';
import { TableResolver } from './table/table.resolver';
import { TableService } from './table/table.service';
import { UserActions } from './user/user.actions';
import { User, UserSchema } from './user/user.entity';
import { UserResolver } from './user/user.resolver';
import { UserService } from './user/user.service';

@Module({
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: Dish.name,
        useFactory: async (connection: Connection) => {
          const schema = DishSchema;
          const AutoIncrement = AutoIncrementFactory(connection);
          schema.plugin(AutoIncrement, { inc_field: 'dishId' });
          return schema;
        },
        inject: [getConnectionToken('Database')],
      },
      {
        name: Menu.name,
        useFactory: async () => {
          return MenuSchema;
        },
        inject: [getConnectionToken('Database')],
      },
      {
        name: Staff.name,
        useFactory: async () => {
          return StaffSchema;
        },
        inject: [getConnectionToken('Database')],
      },
      {
        name: Table.name,
        useFactory: async () => {
          return TableSchema;
        },
        inject: [getConnectionToken('Database')],
      },
      {
        name: Receipt.name,
        useFactory: async () => {
          return ReceiptSchema;
        },
        inject: [getConnectionToken('Database')],
      },
      {
        name: Ingredient.name,
        useFactory: async () => {
          return IngredientSchema;
        },
        inject: [getConnectionToken('Database')],
      },
      {
        name: DishIngredient.name,
        useFactory: async () => {
          return DishIngredientSchema;
        },
        inject: [getConnectionToken('Database')],
      },
      {
        name: Order.name,
        useFactory: async () => {
          return OrderSchema;
        },
        inject: [getConnectionToken('Database')],
      },
      {
        name: OrderDish.name,
        useFactory: async () => {
          return OrderDishSchema;
        },
        inject: [getConnectionToken('Database')],
      },
      {
        name: User.name,
        useFactory: async () => {
          return UserSchema;
        },
        inject: [getConnectionToken('Database')],
      },
      {
        name: Expense.name,
        useFactory: async () => {
          return ExpenseSchema;
        },
        inject: [getConnectionToken('Database')],
      },
      {
        name: Income.name,
        useFactory: async () => {
          return IncomeSchema;
        },
        inject: [getConnectionToken('Database')],
      },
      {
        name: SalaryPayment.name,
        useFactory: async () => {
          return SalaryPaymentSchema;
        },
        inject: [getConnectionToken('Database')],
      },
      {
        name: SemiFinishedProduct.name,
        useFactory: async () => {
          return SemiFinishedProductSchema;
        },
        inject: [getConnectionToken('Database')],
      },
    ]),
    MongooseModule.forFeature([
      {
        name: Dish.name,
        schema: DishSchema,
      },
      {
        name: Menu.name,
        schema: MenuSchema,
      },
      {
        name: Staff.name,
        schema: StaffSchema,
      },
      {
        name: Table.name,
        schema: TableSchema,
      },
      {
        name: Receipt.name,
        schema: ReceiptSchema,
      },
      {
        name: Ingredient.name,
        schema: IngredientSchema,
      },
      {
        name: DishIngredient.name,
        schema: DishIngredientSchema,
      },
      {
        name: Order.name,
        schema: OrderSchema,
      },
      {
        name: OrderDish.name,
        schema: OrderDishSchema,
      },
      {
        name: User.name,
        schema: UserSchema,
      },
      {
        name: Expense.name,
        schema: ExpenseSchema,
      },
      {
        name: Income.name,
        schema: IncomeSchema,
      },
      {
        name: SalaryPayment.name,
        schema: SalaryPaymentSchema,
      },
      {
        name: SemiFinishedProduct.name,
        schema: SemiFinishedProductSchema,
      },
    ]),
  ],
  providers: [
    ConfigService,
    DishResolver, DishService, DishActions,
    MenuResolver, MenuService, MenuActions,
    StaffResolver, StaffService, StaffActions,
    TableResolver, TableService, TableActions,
    ReceiptResolver, ReceiptService, ReceiptActions,
    IngredientResolver, IngredientService, IngredientActions,
    DishIngredientResolver, DishIngredientService, DishIngredientActions,
    OrderResolver, OrderService, OrderActions,
    OrderDishResolver, OrderDishService, OrderDishActions,
    UserResolver, UserService, UserActions,
    ExpenseResolver, ExpenseService, ExpenseActions,
    IncomeResolver, IncomeService, IncomeActions,
    SalaryPaymentResolver, SalaryPaymentService, SalaryPaymentActions,
    FinancialReportResolver, FinancialReportService,
    StockResolver, StockService,
    AIAnalyticsResolver, AIAnalyticsService,
    SemiFinishedProductResolver, SemiFinishedProductService, SemiFinishedProductActions,
  ],
  exports: [UserService],
})

export class ZestyModule {}
