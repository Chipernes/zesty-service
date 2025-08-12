import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongooseModule, getConnectionToken } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import AutoIncrementFactory from 'mongoose-sequence';
import { Dish, DishSchema } from './dish/dish.entity';
import { DishResolver } from './dish/dish.resolver';
import { MenuActions } from './menu/menu.actions';
import { Menu, MenuSchema } from './menu/menu.entity';
import { MenuResolver } from './menu/menu.resolver';
import { MenuService } from './menu/menu.service';
import { ReceiptActions } from './receipt/receipt.actions';
import { Receipt, ReceiptSchema } from './receipt/receipt.entity';
import { ReceiptResolver } from './receipt/receipt.resolver';
import { ReceiptService } from './receipt/receipt.service';
import { StaffActions } from './staff/staff.actions';
import { Staff, StaffSchema } from './staff/staff.entity';
import { StaffResolver } from './staff/staff.resolver';
import { StaffService } from './staff/staff.service';
import { TableActions } from './table/table.actions';
import { Table, TableSchema } from './table/table.entity';
import { TableResolver } from './table/table.resolver';
import { TableService } from './table/table.service';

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
    ]),
  ],
  providers: [
    ConfigService,
    DishResolver, // DishService, DishActions,
    MenuResolver, MenuService, MenuActions,
    StaffResolver, StaffService, StaffActions,
    TableResolver, TableService, TableActions,
    ReceiptResolver, ReceiptService, ReceiptActions,
  ],
})

export class ZestyModule {}
