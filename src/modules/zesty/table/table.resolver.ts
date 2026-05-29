import { UseGuards } from '@nestjs/common';
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UserRole } from '../../../basics/enums/common.enums';
import { IpRestricted } from '../../auth/decorators/ip-restricted.decorator';
import { Roles } from '../../auth/decorators/roles.decorator';
import { GqlJwtGuard } from '../../auth/guards/gql-jwt-quard/gql-jwt.guard';
import { RolesGuard } from '../../auth/guards/roles/roles.guard';
import { Table } from './table.entity';
import { CreateTableInput, UpdateTableInput } from './table.inputs';
import { TableService } from './table.service';

@Resolver(() => Table)
@UseGuards(GqlJwtGuard, RolesGuard)
@IpRestricted()
export class TableResolver {
  constructor(private readonly tableService: TableService) {}

  @Mutation(() => Table)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  createTable(
    @Args('createTableInput') createTableInput: CreateTableInput,
  ): Promise<Table> {
    return this.tableService.create(createTableInput);
  }

  @Query(() => [Table])
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.SERVICE)
  findAllTables(): Promise<Table[]> {
    return this.tableService.findAll();
  }

  @Query(() => Table)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.SERVICE)
  findOneTable(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Table> {
    return this.tableService.findOne(id);
  }

  @Mutation(() => Table)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  updateTable(
    @Args('id', { type: () => String }) id: string,
      @Args('updateTableInput') updateTableInput: UpdateTableInput,
  ): Promise<Table> {
    return this.tableService.update(id, updateTableInput);
  }

  @Mutation(() => Table)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  removeTable(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Table> {
    return this.tableService.remove(id);
  }
}
