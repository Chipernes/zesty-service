import { Injectable } from '@nestjs/common';
import { IngredientActions } from './ingredient.actions';
import { Ingredient } from './ingredient.entity';
import { CreateIngredientInput, UpdateIngredientInput } from './ingredient.inputs';

@Injectable()
export class IngredientService {
  constructor(
    private readonly actions: IngredientActions,
  ) {}

  async create(createIngredientInput: CreateIngredientInput): Promise<Ingredient> {
    const createdIngredient = await this.actions.saveNewIngredientToDb(createIngredientInput);
    return createdIngredient;
  }

  async findAll(): Promise<Ingredient[]> {
    const allIngredients = await this.actions.findAllIngredients();
    return allIngredients;
  }

  async findOne(id: string): Promise<Ingredient> {
    const ingredient = await this.actions.findIngredientById(id);
    return ingredient;
  }

  async update(id: string, updateIngredientInput: UpdateIngredientInput): Promise<Ingredient> {
    const updatedIngredient = await this.actions.updateIngredientById(id, updateIngredientInput);
    return updatedIngredient;
  }

  async remove(id: string): Promise<Ingredient> {
    const removedIngredient = await this.actions.removeIngredientById(id);
    return removedIngredient;
  }

  async findLowStock(): Promise<Ingredient[]> {
    const lowStockIngredients = await this.actions.findLowStockIngredients();
    return lowStockIngredients;
  }

  async updateStock(id: string, quantity: number): Promise<Ingredient> {
    const updatedIngredient = await this.actions.updateStock(id, quantity);
    return updatedIngredient;
  }

  async deductStock(id: string, quantity: number): Promise<Ingredient> {
    const updatedIngredient = await this.actions.deductStock(id, quantity);
    return updatedIngredient;
  }

  async findByIds(ids: string[]): Promise<Ingredient[]> {
    const ingredients = await this.actions.findIngredientsByIds(ids);
    return ingredients;
  }
}
