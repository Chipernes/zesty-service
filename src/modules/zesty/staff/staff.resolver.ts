import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { PaginationInput } from '../../../basics/types/pagination.types';
import { Staff } from './staff.entity';
import { CreateStaffInput, UpdateStaffInput } from './staff.inputs';
import { PaginatedStaffResponse } from './staff.pagination';
import { StaffService } from './staff.service';

@Resolver(() => Staff)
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
