import { Query, Resolver } from '@nestjs/graphql';

@Resolver()
export class DishResolver {
  @Query(() => String)
  hello(): string {
    return 'Hello from GraphQL!';
  }
}
