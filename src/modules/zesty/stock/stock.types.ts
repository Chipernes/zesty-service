import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class MissingItem {
  @Field(() => String)
    itemId: string;

  @Field(() => String)
    itemTitle: string;

  @Field(() => String)
    itemType: 'ingredient' | 'semiFinishedProduct';

  @Field(() => Number)
    required: number;

  @Field(() => Number)
    available: number;

  @Field(() => String)
    unit: string;
}

@ObjectType()
export class DishAvailability {
  @Field(() => String)
    dishId: string;

  @Field(() => Boolean)
    isAvailable: boolean;

  @Field(() => [MissingItem])
    missingItems: MissingItem[];
}
