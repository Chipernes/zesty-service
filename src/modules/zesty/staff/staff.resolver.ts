import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Staff } from './staff.entity';
import { CreateStaffInput, UpdateStaffInput } from './staff.inputs';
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
