import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SemiFinishedProduct } from './semiFinishedProduct.entity';
import { CreateSemiFinishedProductInput, UpdateSemiFinishedProductInput } from './semiFinishedProduct.inputs';

@Injectable()
export class SemiFinishedProductActions {
  constructor(
    @InjectModel(SemiFinishedProduct.name)
    private semiFinishedProductModel: Model<SemiFinishedProduct>,
  ) {}

  async saveNewSemiFinishedProductToDb(
    createInput: CreateSemiFinishedProductInput,
  ): Promise<SemiFinishedProduct> {
    return this.semiFinishedProductModel.create({
      ...createInput,
      created: new Date(),
      updated: new Date(),
    });
  }

  async findAllSemiFinishedProducts(): Promise<SemiFinishedProduct[]> {
    return this.semiFinishedProductModel.find().exec();
  }

  async findSemiFinishedProductById(id: string): Promise<SemiFinishedProduct> {
    return this.semiFinishedProductModel.findById(id).exec() as Promise<SemiFinishedProduct>;
  }

  async updateSemiFinishedProductById(
    id: string,
    updateInput: UpdateSemiFinishedProductInput,
  ): Promise<SemiFinishedProduct> {
    return this.semiFinishedProductModel
      .findByIdAndUpdate(
        id,
        { ...updateInput, updated: new Date() },
        { new: true },
      )
      .exec() as Promise<SemiFinishedProduct>;
  }

  async removeSemiFinishedProductById(id: string): Promise<SemiFinishedProduct> {
    return this.semiFinishedProductModel.findByIdAndDelete(id).exec() as Promise<SemiFinishedProduct>;
  }

  async updateStock(id: string, quantity: number): Promise<SemiFinishedProduct> {
    return this.semiFinishedProductModel
      .findByIdAndUpdate(
        id,
        { stock: quantity, updated: new Date() },
        { new: true },
      )
      .exec() as Promise<SemiFinishedProduct>;
  }

  async incrementStock(id: string, quantity: number): Promise<SemiFinishedProduct> {
    return this.semiFinishedProductModel
      .findByIdAndUpdate(
        id,
        { $inc: { stock: quantity }, updated: new Date() },
        { new: true },
      )
      .exec() as Promise<SemiFinishedProduct>;
  }

  async deductStock(id: string, quantity: number): Promise<SemiFinishedProduct> {
    return this.semiFinishedProductModel
      .findByIdAndUpdate(
        id,
        { $inc: { stock: -quantity }, updated: new Date() },
        { new: true },
      )
      .exec() as Promise<SemiFinishedProduct>;
  }

  async findLowStock(): Promise<SemiFinishedProduct[]> {
    return this.semiFinishedProductModel
      .find({ stock: { $lte: 0 } })
      .exec();
  }

  async findExpiringSoon(days = 3): Promise<SemiFinishedProduct[]> {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + days);
    return this.semiFinishedProductModel
      .find({
        expiryDate: { $lte: targetDate, $gte: new Date() },
      })
      .exec();
  }
}
