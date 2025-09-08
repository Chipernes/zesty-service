import { Injectable } from '@nestjs/common';
import { TableActions } from './table.actions';
import { Table } from './table.entity';
import { CreateTableInput, UpdateTableInput } from './table.inputs';

@Injectable()
export class TableService {
  constructor(
    private readonly actions: TableActions,
  ) {}

  async create(createTableInput: CreateTableInput): Promise<Table> {
    const createdTable = await this.actions.saveNewTableToDb(createTableInput);
    return createdTable;
  }

  async findAll(): Promise<Table[]> {
    const allTables = await this.actions.findAllTables();
    return allTables;
  }

  async findOne(id: string): Promise<Table> {
    const table = await this.actions.findTableById(id);
    return table;
  }

  async update(id: string, updateTableInput: UpdateTableInput): Promise<Table> {
    const table = await this.actions.updateTableById(id, updateTableInput);
    return table;
  }

  async remove(id: string): Promise<Table> {
    const table = await this.actions.removeTableById(id);
    return table;
  }
}
