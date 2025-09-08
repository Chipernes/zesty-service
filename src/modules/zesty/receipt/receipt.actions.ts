import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Receipt } from './receipt.entity';
import { CreateReceiptInput, UpdateReceiptInput } from './receipt.inputs';

@Injectable()
export class ReceiptActions {
  constructor(
    @InjectModel(Receipt.name)
    private readonly receiptModel: Model<Receipt>,
  ) {}

  async saveNewReceiptToDb(createReceiptInput: CreateReceiptInput): Promise<Receipt> {
    try {
      const receipt = await this.receiptModel.create({
        ...createReceiptInput,
        created: new Date(),
        updated: new Date(),
      });

      return receipt;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: 'Unable to create the receipt record',
          name: 'saveNewReceiptToDb',
          originalError: error,
          params: createReceiptInput,
        },
        'saveNewReceiptToDb',
      );
    }
  }

  async findAllReceipts(): Promise<Receipt[]> {
    const receipts = await this.receiptModel
      .find()
      .exec();

    if (!receipts || receipts.length === 0) {
      throw new NotFoundException(
        {
          code: 204,
          message: 'Unable to find any receipt records',
          name: 'findAllReceipts',
        },
        'findAllReceipts',
      );
    }

    return receipts;
  }

  async findReceiptById(id: string): Promise<Receipt> {
    const receipt = await this.receiptModel
      .findOne(
        { _id: id },
      ).exec();

    if (!receipt) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any receipt by id: ${id}`,
          name: 'findReceiptById',
          params: id,
        },
        'findReceiptById',
      );
    }

    return receipt;
  }

  async updateReceiptById(id: string, updateReceiptInput: UpdateReceiptInput): Promise<Receipt> {
    try {
      const updatedReceipt = await this.receiptModel.findOneAndUpdate(
        { _id: id },
        {
          ...updateReceiptInput,
          updated: new Date(),
        },
        { new: true },
      ).exec();

      if (!updatedReceipt) {
        throw new NotFoundException(
          {
            code: 204,
            message: `Unable to find any receipt by id: ${id}`,
            name: 'updateReceiptById',
            params: id,
          },
          'updateReceiptById',
        );
      }

      return updatedReceipt;
    } catch (error) {
      throw new InternalServerErrorException(
        {
          code: 500,
          message: `Cannot find and update the receipt by id: ${id}`,
          name: 'updateReceiptById',
          params: { id, updateReceiptInput },
        },
        'updateReceiptById',
      );
    }
  }

  async removeReceiptById(id: string): Promise<Receipt> {
    const deletedReceipt = await this.receiptModel
      .findOneAndDelete(
        { _id: id },
      ).exec();

    if (!deletedReceipt) {
      throw new NotFoundException(
        {
          code: 204,
          message: `Unable to find any receipt by id: ${id}`,
          name: 'removeReceiptById',
          params: id,
        },
        'removeReceiptById',
      );
    }

    return deletedReceipt;
  }
}
