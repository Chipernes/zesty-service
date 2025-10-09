import { InputType, Field } from '@nestjs/graphql';
import { IsString, IsOptional, IsEmail } from 'class-validator';

@InputType()
export class SignInInput {
  constructor(props?: Partial<SignInInput>) {
    Object.assign(this, props || {});
  }

  @IsOptional()
  @IsString()
  @IsEmail()
  @Field(() => String, { nullable: true })
    email?: string;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    login?: string;

  @IsString()
  @Field(() => String)
    password: string;
}

@InputType()
export class RefreshInput {
  constructor(props?: Partial<RefreshInput>) {
    Object.assign(this, props || {});
  }

  @IsString()
  @Field(() => String, { nullable: true })
    userId: string;
}
