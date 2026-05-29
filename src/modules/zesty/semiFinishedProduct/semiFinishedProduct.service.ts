import { Injectable, BadRequestException } from '@nestjs/common';
import { IngredientUnit } from '../../../basics/enums/common.enums';
import { IngredientActions } from '../ingredient/ingredient.actions';
import { SemiFinishedProductActions } from './semiFinishedProduct.actions';
import { SemiFinishedProduct } from './semiFinishedProduct.entity';
import {
  CreateSemiFinishedProductInput,
  UpdateSemiFinishedProductInput,
  ProduceSemiFinishedProductInput,
} from './semiFinishedProduct.inputs';

const unitLabelsUk: Record<IngredientUnit, string> = {
  [IngredientUnit.GRAM]: 'г',
  [IngredientUnit.KILOGRAM]: 'кг',
  [IngredientUnit.MILLILITER]: 'мл',
  [IngredientUnit.LITER]: 'л',
  [IngredientUnit.PIECE]: 'шт',
};

@Injectable()
export class SemiFinishedProductService {
  constructor(
    private readonly actions: SemiFinishedProductActions,
    private readonly ingredientActions: IngredientActions,
  ) {}

  async create(input: CreateSemiFinishedProductInput): Promise<SemiFinishedProduct> {
    return this.actions.saveNewSemiFinishedProductToDb(input);
  }

  async findAll(): Promise<SemiFinishedProduct[]> {
    return this.actions.findAllSemiFinishedProducts();
  }

  async findOne(id: string): Promise<SemiFinishedProduct> {
    return this.actions.findSemiFinishedProductById(id);
  }

  async update(id: string, input: UpdateSemiFinishedProductInput): Promise<SemiFinishedProduct> {
    return this.actions.updateSemiFinishedProductById(id, input);
  }

  async remove(id: string): Promise<SemiFinishedProduct> {
    return this.actions.removeSemiFinishedProductById(id);
  }

  async updateStock(id: string, quantity: number): Promise<SemiFinishedProduct> {
    return this.actions.updateStock(id, quantity);
  }

  async deductStock(id: string, quantity: number): Promise<SemiFinishedProduct> {
    const product = await this.actions.findSemiFinishedProductById(id);
    if (product.stock < quantity) {
      throw new BadRequestException(
        `Недостатньо напівфабрикату "${product.title}" на складі. Наявно: ${product.stock}, потрібно: ${quantity}`,
      );
    }
    return this.actions.deductStock(id, quantity);
  }

  async produce(input: ProduceSemiFinishedProductInput): Promise<SemiFinishedProduct> {
    const batches = input.batches || 1;
    const product = await this.actions.findSemiFinishedProductById(input.semiFinishedProductId);

    if (!product) {
      throw new BadRequestException('Напівфабрикат не знайдено');
    }

    if (!product.recipe || product.recipe.length === 0) {
      throw new BadRequestException('Рецепт напівфабрикату не визначено');
    }

    const ingredients = await Promise.all(
      product.recipe.map((item) => this.ingredientActions.findIngredientById(item.ingredient.toString())),
    );

    product.recipe.forEach((item, index) => {
      const ingredient = ingredients[index];
      const requiredQuantity = item.quantity * batches;

      if (!ingredient) {
        throw new BadRequestException('Інгредієнт не знайдено');
      }

      if (ingredient.stock < requiredQuantity) {
        const unitLabel = unitLabelsUk[ingredient.unit as IngredientUnit] || ingredient.unit;
        throw new BadRequestException(
          `Недостатньо інгредієнту "${ingredient.title}". `
          + `Наявно: ${ingredient.stock.toFixed(2)} ${unitLabel}, потрібно: ${requiredQuantity.toFixed(2)} ${unitLabel}`,
        );
      }
    });

    await Promise.all(
      product.recipe.map((item) => {
        const requiredQuantity = item.quantity * batches;
        return this.ingredientActions.deductStock(item.ingredient.toString(), requiredQuantity);
      }),
    );

    const producedQuantity = product.outputQuantity * batches;
    const productionDate = new Date();

    const effectiveShelfLifeHours = input.shelfLifeHours ?? product.shelfLifeHours;
    let expiryDate: Date | undefined;
    if (effectiveShelfLifeHours) {
      expiryDate = new Date(productionDate.getTime() + effectiveShelfLifeHours * 60 * 60 * 1000);
    }

    return this.actions.saveNewSemiFinishedProductToDb({
      title: product.title,
      description: product.description,
      unit: product.unit,
      stock: producedQuantity,
      productionDate,
      expiryDate,
      storageConditions: product.storageConditions,
      recipe: product.recipe.map((item) => ({
        ingredient: item.ingredient.toString(),
        quantity: item.quantity,
      })),
      outputQuantity: product.outputQuantity,
      shelfLifeHours: effectiveShelfLifeHours,
      photo: product.photo,
    });
  }

  async findLowStock(): Promise<SemiFinishedProduct[]> {
    return this.actions.findLowStock();
  }

  async findExpiringSoon(days?: number): Promise<SemiFinishedProduct[]> {
    return this.actions.findExpiringSoon(days);
  }
}
