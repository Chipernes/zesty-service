import { InputType, Field, PartialType } from '@nestjs/graphql';
import { IsString, IsEnum, IsOptional } from 'class-validator';
import { UserRole } from '../../../basics/enums/common.enums';

@InputType()
export class CreateUserInput {
  constructor(props?: Partial<CreateUserInput>) {
    Object.assign(this, props || {});
  }

  @IsString()
  @Field(() => String)
    email: string;

  @IsString()
  @Field(() => String)
    login: string;

  @IsString()
  @Field(() => String)
    password: string;

  @IsOptional()
  @IsEnum(UserRole)
  @Field(() => UserRole)
    role: UserRole;
}

@InputType()
export class UpdateUserInput extends PartialType(CreateUserInput) {}
