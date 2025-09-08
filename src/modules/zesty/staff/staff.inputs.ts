import { InputType, Field, PartialType } from '@nestjs/graphql';
import { IsString, IsEnum, IsOptional } from 'class-validator';
import { StaffGender, StaffPosition, StaffStatus } from '../../../basics/enums/common.enums';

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
}

@InputType()
export class UpdateStaffInput extends PartialType(CreateStaffInput) {}
