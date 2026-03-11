import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { createPaginationMeta, PaginationInput } from '../../../basics/types/pagination.types';
import { Staff } from './staff.entity';
import { CreateStaffInput, UpdateStaffInput } from './staff.inputs';
import { PaginatedStaffResponse } from './staff.pagination';

@Injectable()
export class StaffActions {
  constructor(
    @InjectModel(Staff.name)
    private readonly staffModel: Model<Staff>,
  ) {}

  async saveNewStaffToDb(createStaffInput: CreateStaffInput): Promise<Staff> {
    try {
      const staff = await this.staffModel.create({
        ...createStaffInput,
        hired: new Date(),
        created: new Date(),
        updated: new Date(),
      });

      return staff;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: 'Unable to create the staff record',
          name: 'saveNewStaffToDb',
          originalError: error,
          params: createStaffInput,
        },
        'saveNewStaffToDb',
      );
    }
  }

  async findAllStaff(): Promise<Staff[]> {
    const staffList = await this.staffModel
      .find()
      .sort({ created: -1 })
      .exec();

    return staffList || [];
  }

  async findAllStaffPaginated(pagination: PaginationInput): Promise<PaginatedStaffResponse> {
    const { page = 1, limit = 20 } = pagination;
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      this.staffModel
        .find()
        .sort({ created: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),
      this.staffModel.countDocuments().exec(),
    ]);

    return {
      items: items || [],
      meta: createPaginationMeta(total, page, limit),
    };
  }

  async findStaffById(id: string): Promise<Staff> {
    const staff = await this.staffModel
      .findOne({ _id: id })
      .exec();

    if (!staff) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any staff by id: ${id}`,
          name: 'findStaffById',
          params: id,
        },
        'findStaffById',
      );
    }

    return staff;
  }

  async updateStaffById(id: string, updateStaffInput: UpdateStaffInput): Promise<Staff> {
    try {
      const updatedStaff = await this.staffModel.findOneAndUpdate(
        { _id: id },
        {
          ...updateStaffInput,
          updated: new Date(),
        },
        { new: true },
      ).exec();

      if (!updatedStaff) {
        throw new NotFoundException(
          {
            code: 204,
            message: `Unable to find any staff by id: ${id}`,
            name: 'updateStaffById',
            params: id,
          },
          'updateStaffById',
        );
      }

      return updatedStaff;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: `Cannot find and update the staff by id: ${id}`,
          name: 'updateStaffById',
          params: { id, updateStaffInput },
        },
        'updateStaffById',
      );
    }
  }

  async removeStaffById(id: string): Promise<Staff> {
    const deletedStaff = await this.staffModel.findOneAndDelete(
      { _id: id },
    ).exec();

    if (!deletedStaff) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any staff by id: ${id}`,
          name: 'removeStaffById',
          params: id,
        },
        'removeStaffById',
      );
    }

    return deletedStaff;
  }
}
