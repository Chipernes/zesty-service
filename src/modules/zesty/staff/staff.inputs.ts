import { InputType, Field, PartialType, Float } from '@nestjs/graphql';
import { IsString, IsEnum, IsOptional, IsNumber } from 'class-validator';
import { StaffGender, StaffPosition, StaffStatus, SalaryType } from '../../../basics/enums/common.enums';

@InputType()
export class CreateStaffInput {
  constructor(props?: Partial<CreateStaffInput>) {
    Object.assign(this, props || {});
  }

  @IsString()
  @Field(() => String)
    firstName: string;

  @IsString()
  @Field(() => String)
    lastName: string;

  @IsEnum(StaffGender)
  @Field(() => StaffGender)
    gender: StaffGender;

  @IsString()
  @Field(() => String)
    phoneNumber: string;

  @IsString()
  @Field(() => String)
    address: string;

  @IsEnum(StaffPosition)
  @Field(() => StaffPosition)
    position: StaffPosition;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    photo: string;

  @IsEnum(StaffStatus)
  @Field(() => StaffStatus)
    status: StaffStatus;

  @IsOptional()
  @IsNumber()
  @Field(() => Float, { nullable: true })
    baseSalary?: number;

  @IsOptional()
  @IsEnum(SalaryType)
  @Field(() => SalaryType, { nullable: true })
    salaryType?: SalaryType;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    bankAccount?: string;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
    bankName?: string;
}

@InputType()
export class UpdateStaffInput extends PartialType(CreateStaffInput) {}
