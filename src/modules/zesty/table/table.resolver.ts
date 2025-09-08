import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Table } from './table.entity';
import { CreateTableInput, UpdateTableInput } from './table.inputs';
import { TableService } from './table.service';

@Resolver(() => Table)
export class TableResolver {
  constructor(private readonly tableService: TableService) {}

  @Mutation(() => Table)
  createTable(
    @Args('createTableInput') createTableInput: CreateTableInput,
  ): Promise<Table> {
    return this.tableService.create(createTableInput);
  }

  @Query(() => [Table])
  findAllTables(): Promise<Table[]> {
    return this.tableService.findAll();
  }

  @Query(() => Table)
  findOneTable(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Table> {
    return this.tableService.findOne(id);
  }

  @Mutation(() => Table)
  updateTable(
    @Args('id', { type: () => String }) id: string,
      @Args('updateTableInput') updateTableInput: UpdateTableInput,
  ): Promise<Table> {
    return this.tableService.update(id, updateTableInput);
  }

  @Mutation(() => Table)
  removeTable(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Table> {
    return this.tableService.remove(id);
  }
}
