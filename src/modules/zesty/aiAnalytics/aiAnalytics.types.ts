import { ObjectType, Field, Float, Int } from '@nestjs/graphql';

@ObjectType()
export class DishProfitability {
  @Field(() => String)
    dishId: string;

  @Field(() => String)
    dishTitle: string;

  @Field(() => String)
    menuTitle: string;

  @Field(() => Float)
    price: number;

  @Field(() => Float)
    cost: number;

  @Field(() => Float)
    margin: number;

  @Field(() => Float)
    marginPercent: number;

  @Field(() => Int)
    salesCount: number;

  @Field(() => Float)
    totalRevenue: number;

  @Field(() => Float)
    totalProfit: number;
}

@ObjectType()
export class ProfitabilityStats {
  @Field(() => Float)
    averageMarginPercent: number;

  @Field(() => Float)
    totalRevenue: number;

  @Field(() => Float)
    totalCost: number;

  @Field(() => Float)
    totalProfit: number;

  @Field(() => Int)
    totalDishes: number;

  @Field(() => Int)
    lowMarginDishesCount: number;

  @Field(() => Int)
    highMarginDishesCount: number;
}

@ObjectType()
export class AIRecommendation {
  @Field(() => String)
    type: string;

  @Field(() => String)
    title: string;

  @Field(() => String)
    description: string;

  @Field(() => String, { nullable: true })
    dishId?: string;

  @Field(() => String, { nullable: true })
    suggestedAction?: string;
}

@ObjectType()
export class AIAnalysisResult {
  @Field(() => [DishProfitability])
    dishes: DishProfitability[];

  @Field(() => ProfitabilityStats)
    stats: ProfitabilityStats;

  @Field(() => [AIRecommendation])
    recommendations: AIRecommendation[];

  @Field(() => String)
    summary: string;
}

@ObjectType()
export class AIChatResponse {
  @Field(() => String)
    response: string;

  @Field(() => String)
    timestamp: string;
}
