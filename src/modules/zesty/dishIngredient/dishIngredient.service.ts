import { Injectable } from '@nestjs/common';
import { DishIngredientActions } from './dishIngredient.actions';
import { DishIngredient } from './dishIngredient.entity';
import { CreateDishIngredientInput, UpdateDishIngredientInput } from './dishIngredient.inputs';

@Injectable()
export class DishIngredientService {
  constructor(
    private readonly actions: DishIngredientActions,
  ) {}

  async create(createDishIngredientInput: CreateDishIngredientInput): Promise<DishIngredient> {
    const createdDishIngredient = await this.actions.saveNewDishIngredientToDb(createDishIngredientInput);
    return createdDishIngredient;
  }

  async findAll(): Promise<DishIngredient[]> {
    const allDishIngredients = await this.actions.findAllDishIngredients();
    return allDishIngredients;
  }

  async findOne(id: string): Promise<DishIngredient> {
    const dishIngredient = await this.actions.findDishIngredientById(id);
    return dishIngredient;
  }

  async update(id: string, updateDishIngredientInput: UpdateDishIngredientInput): Promise<DishIngredient> {
    const updatedDishIngredient = await this.actions.updateDishIngredientById(id, updateDishIngredientInput);
    return updatedDishIngredient;
  }

  async remove(id: string): Promise<DishIngredient> {
    const removedDishIngredient = await this.actions.removeDishIngredientById(id);
    return removedDishIngredient;
  }

  async findByDishId(dishId: string): Promise<DishIngredient[]> {
    const dishIngredients = await this.actions.findByDishId(dishId);
    return dishIngredients;
  }

  async findByDishIds(dishIds: string[]): Promise<DishIngredient[]> {
    const dishIngredients = await this.actions.findByDishIds(dishIds);
    return dishIngredients;
  }
}
