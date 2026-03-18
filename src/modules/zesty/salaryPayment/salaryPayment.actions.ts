import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PaymentStatus } from '../../../basics/enums/common.enums';
import { createPaginationMeta, PaginationInput } from '../../../basics/types/pagination.types';
import { SalaryPayment } from './salaryPayment.entity';
import { CreateSalaryPaymentInput, UpdateSalaryPaymentInput, SalaryPaymentFilterInput } from './salaryPayment.inputs';
import { PaginatedSalaryPaymentResponse } from './salaryPayment.pagination';

@Injectable()
export class SalaryPaymentActions {
  constructor(
    @InjectModel(SalaryPayment.name)
    private readonly salaryPaymentModel: Model<SalaryPayment>,
  ) {}

  async saveNewSalaryPaymentToDb(createInput: CreateSalaryPaymentInput): Promise<SalaryPayment> {
    try {
      const bonuses = createInput.bonuses || 0;
      const deductions = createInput.deductions || 0;
      const totalAmount = createInput.baseAmount + bonuses - deductions;

      const salaryPayment = await this.salaryPaymentModel.create({
        ...createInput,
        bonuses,
        deductions,
        totalAmount,
        status: PaymentStatus.PENDING,
        created: new Date(),
        updated: new Date(),
      });

      return await salaryPayment.populate('staff');
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: 'Unable to create the salary payment record',
          name: 'saveNewSalaryPaymentToDb',
          originalError: error,
          params: createInput,
        },
        'saveNewSalaryPaymentToDb',
      );
    }
  }

  async findAllSalaryPayments(filter?: SalaryPaymentFilterInput): Promise<SalaryPayment[]> {
    const query: Record<string, unknown> = {};

    if (filter?.staffId) {
      query.staff = filter.staffId;
    }

    if (filter?.status) {
      query.status = filter.status;
    }

    if (filter?.periodFrom || filter?.periodTo) {
      query.periodStart = {};
      if (filter.periodFrom) {
        (query.periodStart as Record<string, Date>).$gte = filter.periodFrom;
      }
      if (filter.periodTo) {
        (query.periodStart as Record<string, Date>).$lte = filter.periodTo;
      }
    }

    const salaryPaymentList = await this.salaryPaymentModel
      .find(query)
      .populate('staff')
      .sort({ periodStart: -1 })
      .exec();

    return salaryPaymentList || [];
  }

  async findAllSalaryPaymentsPaginated(
    filter: SalaryPaymentFilterInput | undefined,
    pagination: PaginationInput,
  ): Promise<PaginatedSalaryPaymentResponse> {
    const { page = 1, limit = 20 } = pagination;
    const skip = (page - 1) * limit;

    const query: Record<string, unknown> = {};

    if (filter?.staffId) {
      query.staff = filter.staffId;
    }

    if (filter?.status) {
      query.status = filter.status;
    }

    if (filter?.periodFrom || filter?.periodTo) {
      query.periodStart = {};
      if (filter.periodFrom) {
        (query.periodStart as Record<string, Date>).$gte = filter.periodFrom;
      }
      if (filter.periodTo) {
        (query.periodStart as Record<string, Date>).$lte = filter.periodTo;
      }
    }

    const [items, total] = await Promise.all([
      this.salaryPaymentModel
        .find(query)
        .populate('staff')
        .sort({ periodStart: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),
      this.salaryPaymentModel.countDocuments(query).exec(),
    ]);

    return {
      items: items || [],
      meta: createPaginationMeta(total, page, limit),
    };
  }

  async findSalaryPaymentById(id: string): Promise<SalaryPayment> {
    const salaryPayment = await this.salaryPaymentModel
      .findOne({ _id: id })
      .populate('staff')
      .exec();

    if (!salaryPayment) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find salary payment by id: ${id}`,
          name: 'findSalaryPaymentById',
          params: id,
        },
        'findSalaryPaymentById',
      );
    }

    return salaryPayment;
  }

  async findSalaryPaymentsByStaffId(staffId: string): Promise<SalaryPayment[]> {
    const salaryPayments = await this.salaryPaymentModel
      .find({ staff: staffId })
      .populate('staff')
      .sort({ periodStart: -1 })
      .exec();

    return salaryPayments || [];
  }

  async updateSalaryPaymentById(id: string, updateInput: UpdateSalaryPaymentInput): Promise<SalaryPayment> {
    try {
      const existing = await this.salaryPaymentModel.findById(id).exec();
      if (!existing) {
        throw new NotFoundException(
          {
            code: 204,
            message: `Unable to find salary payment by id: ${id}`,
            name: 'updateSalaryPaymentById',
            params: id,
          },
          'updateSalaryPaymentById',
        );
      }

      const baseAmount = updateInput.baseAmount ?? existing.baseAmount;
      const bonuses = updateInput.bonuses ?? existing.bonuses;
      const deductions = updateInput.deductions ?? existing.deductions;
      const totalAmount = baseAmount + bonuses - deductions;

      const updatedSalaryPayment = await this.salaryPaymentModel.findOneAndUpdate(
        { _id: id },
        {
          ...updateInput,
          totalAmount,
          updated: new Date(),
        },
        { new: true },
      ).populate('staff').exec();

      if (!updatedSalaryPayment) {
        throw new NotFoundException(`Salary payment with id ${id} not found`);
      }
      return updatedSalaryPayment;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException(
        {
          code: 500,
          message: `Cannot find and update the salary payment by id: ${id}`,
          name: 'updateSalaryPaymentById',
          params: { id, updateInput },
        },
        'updateSalaryPaymentById',
      );
    }
  }

  async markAsPaid(id: string): Promise<SalaryPayment> {
    const updatedSalaryPayment = await this.salaryPaymentModel.findOneAndUpdate(
      { _id: id },
      {
        status: PaymentStatus.PAID,
        paidAt: new Date(),
        updated: new Date(),
      },
      { new: true },
    ).populate('staff').exec();

    if (!updatedSalaryPayment) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find salary payment by id: ${id}`,
          name: 'markAsPaid',
          params: id,
        },
        'markAsPaid',
      );
    }

    return updatedSalaryPayment;
  }

  async removeSalaryPaymentById(id: string): Promise<SalaryPayment> {
    const deletedSalaryPayment = await this.salaryPaymentModel.findOneAndDelete(
      { _id: id },
    ).populate('staff').exec();

    if (!deletedSalaryPayment) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find salary payment by id: ${id}`,
          name: 'removeSalaryPaymentById',
          params: id,
        },
        'removeSalaryPaymentById',
      );
    }

    return deletedSalaryPayment;
  }

  async getTotalSalariesByDateRange(startDate: Date, endDate: Date): Promise<number> {
    const result = await this.salaryPaymentModel.aggregate([
      {
        $match: {
          status: PaymentStatus.PAID,
          paidAt: { $gte: startDate, $lte: endDate },
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$totalAmount' },
        },
      },
    ]).exec();

    return result[0]?.total || 0;
  }

  async getSalaryReportByStaff(startDate: Date, endDate: Date): Promise<{
    staff: string;
    totalPaid: number;
    totalBonuses: number;
    totalDeductions: number;
    paymentsCount: number;
  }[]> {
    const result = await this.salaryPaymentModel.aggregate([
      {
        $match: {
          status: PaymentStatus.PAID,
          paidAt: { $gte: startDate, $lte: endDate },
        },
      },
      {
        $group: {
          _id: '$staff',
          totalPaid: { $sum: '$totalAmount' },
          totalBonuses: { $sum: '$bonuses' },
          totalDeductions: { $sum: '$deductions' },
          paymentsCount: { $sum: 1 },
        },
      },
      {
        $project: {
          staff: '$_id',
          totalPaid: 1,
          totalBonuses: 1,
          totalDeductions: 1,
          paymentsCount: 1,
          _id: 0,
        },
      },
    ]).exec();

    return result;
  }
}
