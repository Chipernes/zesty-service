import { UseGuards } from '@nestjs/common';
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UserRole } from '../../../basics/enums/common.enums';
import { IpRestricted } from '../../auth/decorators/ip-restricted.decorator';
import { Roles } from '../../auth/decorators/roles.decorator';
import { GqlJwtGuard } from '../../auth/guards/gql-jwt-quard/gql-jwt.guard';
import { RolesGuard } from '../../auth/guards/roles/roles.guard';
import { SemiFinishedProduct } from './semiFinishedProduct.entity';
import {
  CreateSemiFinishedProductInput,
  UpdateSemiFinishedProductInput,
  ProduceSemiFinishedProductInput,
} from './semiFinishedProduct.inputs';
import { SemiFinishedProductService } from './semiFinishedProduct.service';

@Resolver(() => SemiFinishedProduct)
@UseGuards(GqlJwtGuard, RolesGuard)
@IpRestricted()
export class SemiFinishedProductResolver {
  constructor(private readonly service: SemiFinishedProductService) {}

  @Query(() => [SemiFinishedProduct], { name: 'semiFinishedProducts' })
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.COOK, UserRole.BAR, UserRole.SERVICE)
  findAll() {
    return this.service.findAll();
  }

  @Query(() => SemiFinishedProduct, { name: 'semiFinishedProduct' })
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.COOK, UserRole.BAR, UserRole.SERVICE)
  findOne(@Args('id', { type: () => String }) id: string) {
    return this.service.findOne(id);
  }

  @Query(() => [SemiFinishedProduct], { name: 'lowStockSemiFinishedProducts' })
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.COOK, UserRole.BAR, UserRole.SERVICE)
  findLowStock() {
    return this.service.findLowStock();
  }

  @Query(() => [SemiFinishedProduct], { name: 'expiringSoonSemiFinishedProducts' })
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.COOK, UserRole.BAR, UserRole.SERVICE)
  findExpiringSoon(@Args('days', { type: () => Number, nullable: true }) days?: number) {
    return this.service.findExpiringSoon(days);
  }

  @Mutation(() => SemiFinishedProduct)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  createSemiFinishedProduct(@Args('input') input: CreateSemiFinishedProductInput) {
    return this.service.create(input);
  }

  @Mutation(() => SemiFinishedProduct)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  updateSemiFinishedProduct(
  @Args('id', { type: () => String }) id: string,
    @Args('input') input: UpdateSemiFinishedProductInput,
  ) {
    return this.service.update(id, input);
  }

  @Mutation(() => SemiFinishedProduct)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  removeSemiFinishedProduct(@Args('id', { type: () => String }) id: string) {
    return this.service.remove(id);
  }

  @Mutation(() => SemiFinishedProduct)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION, UserRole.COOK, UserRole.BAR, UserRole.SERVICE)
  produceSemiFinishedProduct(@Args('input') input: ProduceSemiFinishedProductInput) {
    return this.service.produce(input);
  }

  @Mutation(() => SemiFinishedProduct)
  @Roles(UserRole.ADMIN, UserRole.ADMINISTRATION)
  updateSemiFinishedProductStock(
  @Args('id', { type: () => String }) id: string,
    @Args('quantity', { type: () => Number }) quantity: number,
  ) {
    return this.service.updateStock(id, quantity);
  }
}
