import { UseGuards } from '@nestjs/common';
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UserRole } from '../../../basics/enums/common.enums';
import { PaginationInput } from '../../../basics/types/pagination.types';
import { IpRestricted } from '../../auth/decorators/ip-restricted.decorator';
import { Roles } from '../../auth/decorators/roles.decorator';
import { GqlJwtGuard } from '../../auth/guards/gql-jwt-quard/gql-jwt.guard';
import { RolesGuard } from '../../auth/guards/roles/roles.guard';
import { Staff } from './staff.entity';
import { CreateStaffInput, UpdateStaffInput } from './staff.inputs';
import { PaginatedStaffResponse } from './staff.pagination';
import { StaffService } from './staff.service';

@Resolver(() => Staff)
@UseGuards(GqlJwtGuard, RolesGuard)
@Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
@IpRestricted()
export class StaffResolver {
  constructor(private readonly staffService: StaffService) {}

  @Mutation(() => Staff)
  createStaff(
    @Args('createStaffInput') createStaffInput: CreateStaffInput,
  ): Promise<Staff> {
    return this.staffService.create(createStaffInput);
  }

  @Query(() => [Staff])
  findAllStaff(): Promise<Staff[]> {
    return this.staffService.findAll();
  }

  @Query(() => PaginatedStaffResponse)
  findAllStaffPaginated(
    @Args('pagination', { nullable: true }) pagination?: PaginationInput,
  ): Promise<PaginatedStaffResponse> {
    return this.staffService.findAllPaginated(pagination || { page: 1, limit: 20 });
  }

  @Query(() => Staff)
  findOneStaff(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Staff> {
    return this.staffService.findOne(id);
  }

  @Mutation(() => Staff)
  updateStaff(
    @Args('id', { type: () => String }) id: string,
      @Args('updateStaffInput') updateStaffInput: UpdateStaffInput,
  ): Promise<Staff> {
    return this.staffService.update(id, updateStaffInput);
  }

  @Mutation(() => Staff)
  removeStaff(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Staff> {
    return this.staffService.remove(id);
  }
}
