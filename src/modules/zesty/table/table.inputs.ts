import { InputType, Field, PartialType, Int } from '@nestjs/graphql';
import {
  IsString, IsEnum, IsOptional, IsNumber, IsMongoId, Min, Max,
} from 'class-validator';
import { TableSection, TableStatus } from '../../../basics/enums/common.enums';

@InputType()
export class CreateTableInput {
  constructor(props?: Partial<CreateTableInput>) {
    Object.assign(this, props || {});
  }

  @IsNumber()
  @Field(() => Int)
    number: number;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    name?: string;

  @IsEnum(TableSection)
  @Field(() => TableSection)
    section: TableSection;

  @IsNumber()
  @Min(1)
  @Max(20)
  @Field(() => Int)
    capacity: number;

  @IsEnum(TableStatus)
  @Field(() => TableStatus)
    status: TableStatus;

  @IsOptional()
  @IsMongoId()
  @Field(() => String, { nullable: true })
    assignedWaiterId?: string;
}

@InputType()
export class UpdateTableInput extends PartialType(CreateTableInput) {}
