import { Resolver, Query, Args } from '@nestjs/graphql';
import { AIAnalyticsService } from './aiAnalytics.service';
import {
  DishProfitability,
  AIAnalysisResult,
  AIChatResponse,
} from './aiAnalytics.types';

@Resolver()
export class AIAnalyticsResolver {
  constructor(private readonly aiAnalyticsService: AIAnalyticsService) {}

  @Query(() => [DishProfitability], { name: 'getDishesWithProfitability' })
  async getDishesWithProfitability(): Promise<DishProfitability[]> {
    return this.aiAnalyticsService.getAllDishesWithProfitability();
  }

  @Query(() => AIAnalysisResult, { name: 'getAIAnalysis' })
  async getAIAnalysis(): Promise<AIAnalysisResult> {
    return this.aiAnalyticsService.getAIAnalysis();
  }

  @Query(() => AIChatResponse, { name: 'askAI' })
  async askAI(@Args('question') question: string): Promise<AIChatResponse> {
    return this.aiAnalyticsService.askAI(question);
  }
}
