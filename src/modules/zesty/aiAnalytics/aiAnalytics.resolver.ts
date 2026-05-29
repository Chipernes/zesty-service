import { UseGuards } from '@nestjs/common';
import { Resolver, Query, Args } from '@nestjs/graphql';
import { UserRole } from '../../../basics/enums/common.enums';
import { IpRestricted } from '../../auth/decorators/ip-restricted.decorator';
import { Roles } from '../../auth/decorators/roles.decorator';
import { GqlJwtGuard } from '../../auth/guards/gql-jwt-quard/gql-jwt.guard';
import { RolesGuard } from '../../auth/guards/roles/roles.guard';
import { AIAnalyticsService } from './aiAnalytics.service';
import {
  DishProfitability,
  AIAnalysisResult,
  AIChatResponse,
} from './aiAnalytics.types';

@Resolver()
@IpRestricted()
@UseGuards(GqlJwtGuard, RolesGuard)
@Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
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
