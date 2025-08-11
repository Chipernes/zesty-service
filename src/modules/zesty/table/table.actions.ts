import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Table } from './table.entity';
import { CreateTableInput, UpdateTableInput } from './table.inputs';

@Injectable()
export class TableActions {
  constructor(
    @InjectModel(Table.name)
    private readonly tableModel: Model<Table>,
  ) {}

  async saveNewTableToDb(createTableInput: CreateTableInput): Promise<Table> {
    try {
      const table = await this.tableModel.create({
        ...createTableInput,
        created: new Date(),
        updated: new Date(),
      });

      return table;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: 'Unable to create the table record',
          name: 'saveNewTableToDb',
          originalError: error,
          params: createTableInput,
        },
        'saveNewTableToDb',
      );
    }
  }

  async findAllTables(): Promise<Table[]> {
    const tables = await this.tableModel
      .find()
      .exec();

    if (!tables || tables.length === 0) {
      throw new NotFoundException(
        {
          code: 204,
          message: 'Unable to find any table records',
          name: 'findAllTables',
        },
        'findAllTables',
      );
    }

    return tables;
  }

  async findTableById(id: string): Promise<Table> {
    const table = await this.tableModel
      .findOne(
        { _id: id },
      ).exec();

    if (!table) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any table by id: ${id}`,
          name: 'findTableById',
          params: id,
        },
        'findTableById',
      );
    }

    return table;
  }

  async updateTableById(id: string, updateTableInput: UpdateTableInput): Promise<Table> {
    try {
      const updatedTable = await this.tableModel.findOneAndUpdate(
        { _id: id },
        {
          ...updateTableInput,
          updated: new Date(),
        },
        { new: true },
      ).exec();

      if (!updatedTable) {
        throw new NotFoundException(
          {
            code: 204,
            message: `Unable to find any table by id: ${id}`,
            name: 'updateTableById',
            params: id,
          },
          'updateTableById',
        );
      }

      return updatedTable;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: `Cannot find and update the table by id: ${id}`,
          name: 'updateTableById',
          params: { id, updateTableInput },
        },
        'updateTableById',
      );
    }
  }

  async removeTableById(id: string): Promise<Table> {
    const deletedTable = await this.tableModel.findOneAndDelete(
      { _id: id },
    ).exec();

    if (!deletedTable) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any table by id: ${id}`,
          name: 'removeTableById',
          params: id,
        },
        'removeTableById',
      );
    }

    return deletedTable;
  }
}
