import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { SemiFinishedProduct } from './semiFinishedProduct.entity';
import {
  CreateSemiFinishedProductInput,
  UpdateSemiFinishedProductInput,
  ProduceSemiFinishedProductInput,
} from './semiFinishedProduct.inputs';
import { SemiFinishedProductService } from './semiFinishedProduct.service';

@Resolver(() => SemiFinishedProduct)
export class SemiFinishedProductResolver {
  constructor(private readonly service: SemiFinishedProductService) {}

  @Query(() => [SemiFinishedProduct], { name: 'semiFinishedProducts' })
  findAll() {
    return this.service.findAll();
  }

  @Query(() => SemiFinishedProduct, { name: 'semiFinishedProduct' })
  findOne(@Args('id', { type: () => String }) id: string) {
    return this.service.findOne(id);
  }

  @Query(() => [SemiFinishedProduct], { name: 'lowStockSemiFinishedProducts' })
  findLowStock() {
    return this.service.findLowStock();
  }

  @Query(() => [SemiFinishedProduct], { name: 'expiringSoonSemiFinishedProducts' })
  findExpiringSoon(@Args('days', { type: () => Number, nullable: true }) days?: number) {
    return this.service.findExpiringSoon(days);
  }

  @Mutation(() => SemiFinishedProduct)
  createSemiFinishedProduct(@Args('input') input: CreateSemiFinishedProductInput) {
    return this.service.create(input);
  }

  @Mutation(() => SemiFinishedProduct)
  updateSemiFinishedProduct(
  @Args('id', { type: () => String }) id: string,
    @Args('input') input: UpdateSemiFinishedProductInput,
  ) {
    return this.service.update(id, input);
  }

  @Mutation(() => SemiFinishedProduct)
  removeSemiFinishedProduct(@Args('id', { type: () => String }) id: string) {
    return this.service.remove(id);
  }

  @Mutation(() => SemiFinishedProduct)
  produceSemiFinishedProduct(@Args('input') input: ProduceSemiFinishedProductInput) {
    return this.service.produce(input);
  }

  @Mutation(() => SemiFinishedProduct)
  updateSemiFinishedProductStock(
  @Args('id', { type: () => String }) id: string,
    @Args('quantity', { type: () => Number }) quantity: number,
  ) {
    return this.service.updateStock(id, quantity);
  }
}
