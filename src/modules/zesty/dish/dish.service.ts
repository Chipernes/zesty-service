import { Injectable } from '@nestjs/common';
import { DishActions } from './dish.actions';
import { Dish } from './dish.entity';
import { CreateDishInput, UpdateDishInput } from './dish.inputs';

@Injectable()
export class DishService {
  constructor(
    private readonly actions: DishActions,
  ) {}

  async create(createDishInput: CreateDishInput): Promise<Dish> {
    const createdDish = await this.actions.saveNewDishToDb(createDishInput);
    return createdDish;
  }

  async findAll(): Promise<Dish[]> {
    const allDishes = await this.actions.findAllDishes();
    return allDishes;
  }

  async findOne(id: string): Promise<Dish> {
    const dish = await this.actions.findDishById(id);
    return dish;
  }

  async update(id: string, updateDishInput: UpdateDishInput): Promise<Dish> {
    const dish = await this.actions.updateDishById(id, updateDishInput);
    return dish;
  }

  async remove(id: string): Promise<Dish> {
    const dish = await this.actions.removeDishById(id);
    return dish;
  }

  async incrementLikes(id: string): Promise<Dish> {
    const dish = await this.actions.incrementLikes(id);
    return dish;
  }
}
