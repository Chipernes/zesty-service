import { Injectable } from '@nestjs/common';
import { PaginationInput } from '../../../basics/types/pagination.types';
import { StaffActions } from './staff.actions';
import { Staff } from './staff.entity';
import { CreateStaffInput, UpdateStaffInput } from './staff.inputs';
import { PaginatedStaffResponse } from './staff.pagination';

@Injectable()
export class StaffService {
  constructor(
    private readonly actions: StaffActions,
  ) {}

  async create(createStaffInput: CreateStaffInput): Promise<Staff> {
    const createdStaff = await this.actions.saveNewStaffToDb(createStaffInput);
    return createdStaff;
  }

  async findAll(): Promise<Staff[]> {
    const allStaff = await this.actions.findAllStaff();
    return allStaff;
  }

  async findAllPaginated(pagination: PaginationInput): Promise<PaginatedStaffResponse> {
    return this.actions.findAllStaffPaginated(pagination);
  }

  async findOne(id: string): Promise<Staff> {
    const staff = await this.actions.findStaffById(id);
    return staff;
  }

  async update(id: string, updateStaffInput: UpdateStaffInput): Promise<Staff> {
    const staff = await this.actions.updateStaffById(id, updateStaffInput);
    return staff;
  }

  async remove(id: string): Promise<Staff> {
    const staff = await this.actions.removeStaffById(id);
    return staff;
  }
}
