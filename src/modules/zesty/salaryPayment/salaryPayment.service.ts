import { Injectable } from '@nestjs/common';
import { SalaryPaymentActions } from './salaryPayment.actions';
import { SalaryPayment } from './salaryPayment.entity';
import { CreateSalaryPaymentInput, UpdateSalaryPaymentInput, SalaryPaymentFilterInput } from './salaryPayment.inputs';

@Injectable()
export class SalaryPaymentService {
  constructor(
    private readonly actions: SalaryPaymentActions,
  ) {}

  async create(createInput: CreateSalaryPaymentInput): Promise<SalaryPayment> {
    const createdSalaryPayment = await this.actions.saveNewSalaryPaymentToDb(createInput);
    return createdSalaryPayment;
  }

  async findAll(filter?: SalaryPaymentFilterInput): Promise<SalaryPayment[]> {
    const allSalaryPayments = await this.actions.findAllSalaryPayments(filter);
    return allSalaryPayments;
  }

  async findOne(id: string): Promise<SalaryPayment> {
    const salaryPayment = await this.actions.findSalaryPaymentById(id);
    return salaryPayment;
  }

  async findByStaff(staffId: string): Promise<SalaryPayment[]> {
    const salaryPayments = await this.actions.findSalaryPaymentsByStaffId(staffId);
    return salaryPayments;
  }

  async update(id: string, updateInput: UpdateSalaryPaymentInput): Promise<SalaryPayment> {
    const salaryPayment = await this.actions.updateSalaryPaymentById(id, updateInput);
    return salaryPayment;
  }

  async markAsPaid(id: string): Promise<SalaryPayment> {
    const salaryPayment = await this.actions.markAsPaid(id);
    return salaryPayment;
  }

  async remove(id: string): Promise<SalaryPayment> {
    const salaryPayment = await this.actions.removeSalaryPaymentById(id);
    return salaryPayment;
  }

  async getTotalByDateRange(startDate: Date, endDate: Date): Promise<number> {
    return this.actions.getTotalSalariesByDateRange(startDate, endDate);
  }

  async getSalaryReport(startDate: Date, endDate: Date) {
    return this.actions.getSalaryReportByStaff(startDate, endDate);
  }
}
