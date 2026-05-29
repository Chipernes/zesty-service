import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import Groq from 'groq-sdk';
import { Model, Types } from 'mongoose';
import { OrderDishStatus } from '../../../basics/enums/common.enums';
import { Dish } from '../dish/dish.entity';
import { DishIngredient } from '../dishIngredient/dishIngredient.entity';
import { Ingredient } from '../ingredient/ingredient.entity';
import { Menu } from '../menu/menu.entity';
import { OrderDish } from '../orderDish/orderDish.entity';
import { SemiFinishedProduct } from '../semiFinishedProduct/semiFinishedProduct.entity';
import {
  DishProfitability,
  ProfitabilityStats,
  AIRecommendation,
  AIAnalysisResult,
  AIChatResponse,
} from './aiAnalytics.types';

@Injectable()
export class AIAnalyticsService {
  private readonly logger = new Logger(AIAnalyticsService.name);

  private groq: Groq | null = null;

  private readonly MODEL = 'llama-3.1-8b-instant';

  constructor(
    @InjectModel(Dish.name)
    private readonly dishModel: Model<Dish>,
    @InjectModel(DishIngredient.name)
    private readonly dishIngredientModel: Model<DishIngredient>,
    @InjectModel(OrderDish.name)
    private readonly orderDishModel: Model<OrderDish>,
    @InjectModel(Ingredient.name)
    private readonly ingredientModel: Model<Ingredient>,
  ) {
    const apiKey = process.env.GROQ_API_KEY;
    if (apiKey) {
      this.groq = new Groq({ apiKey });
    }
  }

  async calculateDishCost(dishId: string): Promise<number> {
    const objectId = new Types.ObjectId(dishId);
    const dishIngredients = await this.dishIngredientModel
      .find({ dish: objectId })
      .populate('ingredient')
      .populate('semiFinishedProduct')
      .exec();

    let totalCost = 0;
    dishIngredients.forEach((di) => {
      const ingredient = di.ingredient as unknown as Ingredient;
      const semiFinishedProduct = di.semiFinishedProduct as unknown as SemiFinishedProduct;

      if (ingredient?.costPerUnit) {
        totalCost += di.quantity * ingredient.costPerUnit;
      } else if (semiFinishedProduct?.costPerUnit) {
        totalCost += di.quantity * semiFinishedProduct.costPerUnit;
      }
    });

    return Math.round(totalCost * 100) / 100;
  }

  async getDishSalesCount(dishId: string, daysBack = 30): Promise<number> {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - daysBack);
    const objectId = new Types.ObjectId(dishId);

    const result = await this.orderDishModel.aggregate([
      {
        $match: {
          dish: objectId,
          status: OrderDishStatus.SERVED,
          created: { $gte: startDate },
        },
      },
      {
        $group: {
          _id: null,
          totalQuantity: { $sum: '$quantity' },
        },
      },
    ]);

    return result[0]?.totalQuantity || 0;
  }

  async getAllDishesWithProfitability(): Promise<DishProfitability[]> {
    const dishes = await this.dishModel.find().populate('menu').exec();
    const profitabilityData: DishProfitability[] = [];

    await Promise.all(
      dishes.map(async (dish) => {
        const cost = await this.calculateDishCost(dish._id.toString());
        const salesCount = await this.getDishSalesCount(dish._id.toString());
        const menu = dish.menu as unknown as Menu;

        const margin = dish.price - cost;
        const marginPercent = dish.price > 0 ? (margin / dish.price) * 100 : 0;
        const totalRevenue = dish.price * salesCount;
        const totalProfit = margin * salesCount;

        profitabilityData.push({
          dishId: dish._id.toString(),
          dishTitle: dish.title,
          menuTitle: menu?.title || 'Без категорії',
          price: dish.price,
          cost: Math.round(cost * 100) / 100,
          margin: Math.round(margin * 100) / 100,
          marginPercent: Math.round(marginPercent * 100) / 100,
          salesCount,
          totalRevenue: Math.round(totalRevenue * 100) / 100,
          totalProfit: Math.round(totalProfit * 100) / 100,
        });
      }),
    );

    return profitabilityData.sort((a, b) => b.totalProfit - a.totalProfit);
  }

  calculateStats(dishes: DishProfitability[]): ProfitabilityStats {
    const totalRevenue = dishes.reduce((sum, d) => sum + d.totalRevenue, 0);
    const totalCost = dishes.reduce((sum, d) => sum + d.cost * d.salesCount, 0);
    const totalProfit = dishes.reduce((sum, d) => sum + d.totalProfit, 0);
    const averageMarginPercent = dishes.length > 0
      ? dishes.reduce((sum, d) => sum + d.marginPercent, 0) / dishes.length
      : 0;

    const lowMarginDishesCount = dishes.filter((d) => d.marginPercent < 25).length;
    const highMarginDishesCount = dishes.filter((d) => d.marginPercent >= 50).length;

    return {
      averageMarginPercent: Math.round(averageMarginPercent * 100) / 100,
      totalRevenue: Math.round(totalRevenue * 100) / 100,
      totalCost: Math.round(totalCost * 100) / 100,
      totalProfit: Math.round(totalProfit * 100) / 100,
      totalDishes: dishes.length,
      lowMarginDishesCount,
      highMarginDishesCount,
    };
  }

  private formatDishesForAI(dishes: DishProfitability[]): string {
    return dishes.map((d) => (
      `${d.dishTitle} | ${d.menuTitle} | Ціна: ${d.price} | `
      + `Собівартість: ${d.cost.toFixed(0)} | Маржа: ${d.marginPercent.toFixed(0)}% | `
      + `Продажів: ${d.salesCount} | Прибуток: ${d.totalProfit.toFixed(0)} грн`
    )).join('\n');
  }

  private formatStatsForAI(stats: ProfitabilityStats): string {
    return `- Всього страв: ${stats.totalDishes}
- Середня маржа: ${stats.averageMarginPercent.toFixed(1)}%
- Загальний дохід: ${stats.totalRevenue.toFixed(0)} грн
- Загальний прибуток: ${stats.totalProfit.toFixed(0)} грн
- Страв з низькою маржею (<25%): ${stats.lowMarginDishesCount}
- Страв з високою маржею (>50%): ${stats.highMarginDishesCount}`;
  }

  async generateAIRecommendations(
    dishes: DishProfitability[],
    stats: ProfitabilityStats,
  ): Promise<AIRecommendation[]> {
    if (!this.groq) {
      return this.generateBasicRecommendations(dishes, stats);
    }

    const prompt = `Ти - AI аналітик ресторану "Zesty". Проаналізуй дані та створи ЗАВЖДИ 5 рекомендацій.

ДАНІ:
${this.formatStatsForAI(stats)}

СТРАВИ:
${this.formatDishesForAI(dishes)}

ОБОВ'ЯЗКОВІ 5 РЕКОМЕНДАЦІЙ (завжди в такому порядку):
1. type: "success" - ТОП-3 найприбутковіші страви (назви + прибуток в грн)
2. type: "warning" - Страви з низькою маржею <30% (назви + % маржі), або "Всі страви мають хорошу маржу" якщо таких немає
3. type: "info" - Найпопулярніша категорія (назва + кількість продажів)
4. type: "warning" - Непопулярні страви з продажами <10 (назви), або "Всі страви продаються добре" якщо таких немає
5. type: "info" - Загальна оцінка та одна конкретна порада для покращення

Формат JSON:
[{"type":"success|warning|info", "title":"заголовок до 40 символів", "description":"опис з цифрами", "suggestedAction":"коротка порада"}]

Відповідай ТІЛЬКИ валідним JSON масивом:`;

    try {
      const response = await this.groq.chat.completions.create({
        model: this.MODEL,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3,
        max_tokens: 1500,
      });

      const content = response.choices[0]?.message?.content || '[]';
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        const recommendations = JSON.parse(jsonMatch[0]) as AIRecommendation[];
        return recommendations;
      }
      return this.generateBasicRecommendations(dishes, stats);
    } catch (error) {
      this.logger.error('Error generating AI recommendations:', error);
      return this.generateBasicRecommendations(dishes, stats);
    }
  }

  generateBasicRecommendations(
    dishes: DishProfitability[],
    stats: ProfitabilityStats,
  ): AIRecommendation[] {
    const recommendations: AIRecommendation[] = [];

    const lowMarginDishes = dishes
      .filter((d) => d.marginPercent < 25 && d.marginPercent > 0)
      .slice(0, 3);

    if (lowMarginDishes.length > 0) {
      const dishList = lowMarginDishes
        .map((d) => `${d.dishTitle} (${d.marginPercent.toFixed(0)}%)`)
        .join(', ');
      recommendations.push({
        type: 'warning',
        title: `${lowMarginDishes.length} страв з низькою маржею`,
        description: dishList,
        suggestedAction: 'Розгляньте підвищення цін або оптимізацію собівартості',
      });
    }

    const topDishes = dishes.filter((d) => d.salesCount > 0).slice(0, 3);
    if (topDishes.length > 0) {
      const dishList = topDishes
        .map((d) => `${d.dishTitle} (${d.totalProfit.toFixed(0)} грн)`)
        .join(', ');
      recommendations.push({
        type: 'success',
        title: 'Топ страви за прибутком',
        description: dishList,
        suggestedAction: 'Просувайте ці страви активніше',
      });
    }

    recommendations.push({
      type: 'info',
      title: `Середня маржа: ${stats.averageMarginPercent.toFixed(1)}%`,
      description: `Загальний прибуток: ${stats.totalProfit.toFixed(0)} грн`,
      suggestedAction: stats.averageMarginPercent < 40
        ? 'Рекомендуємо оптимізувати собівартість'
        : 'Маржинальність в нормі',
    });

    return recommendations;
  }

  async generateAISummary(
    dishes: DishProfitability[],
    stats: ProfitabilityStats,
  ): Promise<string> {
    if (!this.groq) {
      return this.generateBasicSummary(stats);
    }

    const prompt = `Ти - AI аналітик ресторану "Zesty". Напиши звіт (3 речення) українською.

ДАНІ:
${this.formatStatsForAI(stats)}

ТОП-3 СТРАВИ:
${this.formatDishesForAI(dishes.slice(0, 3))}

ФОРМАТ ВІДПОВІДІ (3 речення):
1. Загальна статистика: кількість страв, середня маржа, загальний прибуток
2. Лідери продажів: назви топ-3 страв
3. Одна конкретна рекомендація

Тільки текст, без форматування та списків.`;

    try {
      const response = await this.groq.chat.completions.create({
        model: this.MODEL,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.5,
        max_tokens: 500,
      });

      return response.choices[0]?.message?.content || this.generateBasicSummary(stats);
    } catch (error) {
      this.logger.error('Error generating AI summary:', error);
      return this.generateBasicSummary(stats);
    }
  }

  generateBasicSummary(stats: ProfitabilityStats): string {
    const avgMargin = stats.averageMarginPercent.toFixed(1);
    const totalProfit = stats.totalProfit.toFixed(0);
    const lowMarginNote = stats.lowMarginDishesCount > 0
      ? `Увага: ${stats.lowMarginDishesCount} страв з маржею нижче 25%.`
      : 'Всі страви мають прийнятну маржу.';

    return `Аналіз ${stats.totalDishes} страв: середня маржа ${avgMargin}%, `
      + `загальний прибуток ${totalProfit} грн. ${lowMarginNote}`;
  }

  async getAIAnalysis(): Promise<AIAnalysisResult> {
    const dishes = await this.getAllDishesWithProfitability();
    const stats = this.calculateStats(dishes);

    const [recommendations, summary] = await Promise.all([
      this.generateAIRecommendations(dishes, stats),
      this.generateAISummary(dishes, stats),
    ]);

    return {
      dishes,
      stats,
      recommendations,
      summary,
    };
  }

  async askAI(question: string): Promise<AIChatResponse> {
    const dishes = await this.getAllDishesWithProfitability();
    const stats = this.calculateStats(dishes);

    let response: string;

    if (this.groq) {
      try {
        const context = `Ти - AI асистент ресторану "Zesty". Відповідай українською, коротко та по суті.

ДАНІ РЕСТОРАНУ:
${this.formatStatsForAI(stats)}

СТРАВИ:
${this.formatDishesForAI(dishes)}

ПИТАННЯ: ${question}

ПРАВИЛА ВІДПОВІДІ:
- Використовуй конкретні цифри з даних
- Називай страви та категорії
- Давай практичні поради
- Відповідь до 200 слів`;

        const result = await this.groq.chat.completions.create({
          model: this.MODEL,
          messages: [{ role: 'user', content: context }],
          temperature: 0.5,
          max_tokens: 1000,
        });

        response = result.choices[0]?.message?.content
          || 'Вибачте, не вдалося отримати відповідь.';
      } catch (error) {
        this.logger.error('Groq API error:', error);
        response = 'Вибачте, виникла помилка при обробці запиту. Спробуйте пізніше.';
      }
    } else {
      response = 'AI асистент недоступний. Налаштуйте GROQ_API_KEY.';
    }

    return {
      response,
      timestamp: new Date().toISOString(),
    };
  }
}
