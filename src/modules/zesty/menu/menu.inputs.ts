import { InputType, Field, PartialType } from '@nestjs/graphql';
import { IsString } from 'class-validator';

@InputType()
export class CreateMenuInput {
  constructor(props?: Partial<CreateMenuInput>) {
    Object.assign(this, props || {});
  }

  @IsString()
  @Field(() => String)
    title: string;

  @IsString()
  @Field(() => String)
    type: string;
}

@InputType()
export class UpdateMenuInput extends PartialType(CreateMenuInput) {}
