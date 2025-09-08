import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Receipt } from './receipt.entity';
import { CreateReceiptInput, UpdateReceiptInput } from './receipt.inputs';
import { ReceiptService } from './receipt.service';

@Resolver(() => Receipt)
export class ReceiptResolver {
  constructor(private readonly receiptService: ReceiptService) {}

  @Mutation(() => Receipt)
  createReceipt(
    @Args('createReceiptInput') createReceiptInput: CreateReceiptInput,
  ): Promise<Receipt> {
    return this.receiptService.create(createReceiptInput);
  }

  @Query(() => [Receipt])
  findAllReceipts(): Promise<Receipt[]> {
    return this.receiptService.findAll();
  }

  @Query(() => Receipt)
  findOneReceipt(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Receipt> {
    return this.receiptService.findOne(id);
  }

  @Mutation(() => Receipt)
  updateReceipt(
    @Args('id', { type: () => String }) id: string,
      @Args('updateReceiptInput') updateReceiptInput: UpdateReceiptInput,
  ): Promise<Receipt> {
    return this.receiptService.update(id, updateReceiptInput);
  }

  @Mutation(() => Receipt)
  removeReceipt(
    @Args('id', { type: () => String }) id: string,
  ): Promise<Receipt> {
    return this.receiptService.remove(id);
  }
}
