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
import { StaffActions } from './staff/staff.actions';
import { Staff, StaffSchema } from './staff/staff.entity';
import { StaffResolver } from './staff/staff.resolver';
import { StaffService } from './staff/staff.service';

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
    ]),
  ],
  providers: [
    ConfigService,
    DishResolver, // DishService, DishActions,
    MenuResolver, MenuService, MenuActions,
    StaffResolver, StaffService, StaffActions,
  ],
})

export class ZestyModule {}
