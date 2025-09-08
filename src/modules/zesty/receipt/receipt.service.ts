import { Injectable } from '@nestjs/common';
import { ReceiptActions } from './receipt.actions';
import { Receipt } from './receipt.entity';
import { CreateReceiptInput, UpdateReceiptInput } from './receipt.inputs';

@Injectable()
export class ReceiptService {
  constructor(
    private readonly actions: ReceiptActions,
  ) {}

  async create(createReceiptInput: CreateReceiptInput): Promise<Receipt> {
    const createdReceipt = await this.actions.saveNewReceiptToDb(createReceiptInput);
    return createdReceipt;
  }

  async findAll(): Promise<Receipt[]> {
    const allReceipts = await this.actions.findAllReceipts();
    return allReceipts;
  }

  async findOne(id: string): Promise<Receipt> {
    const receipt = await this.actions.findReceiptById(id);
    return receipt;
  }

  async update(id: string, updateReceiptInput: UpdateReceiptInput): Promise<Receipt> {
    const receipt = await this.actions.updateReceiptById(id, updateReceiptInput);
    return receipt;
  }

  async remove(id: string): Promise<Receipt> {
    const receipt = await this.actions.removeReceiptById(id);
    return receipt;
  }
}
