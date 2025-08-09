import { ObjectType, Field, GraphQLISODateTime } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ObjectId } from 'mongodb';
import { Document } from 'mongoose';
import { StaffGender, StaffPosition, StaffStatus } from '../../../basics/enums/common.enums';

@Schema()
@ObjectType('Staff')
export class Staff extends Document {
  constructor(props: Partial<Staff>) {
    super();
    Object.assign(this, props);
  }

  @Field(() => String)
  declare _id: ObjectId;

  @Prop({ required: true })
  @Field((_type) => String)
    firstName: string;

  @Prop({ required: true })
  @Field((_type) => String)
    lastName: string;

  @Prop({ enum: StaffGender, required: true })
  @Field((_type) => StaffGender)
    gender: StaffGender;

  @Prop({ required: true })
  @Field((_type) => String)
    phoneNumber: string;

  @Prop({ required: true })
  @Field((_type) => String)
    address: string;

  @Prop({ enum: StaffPosition, required: true })
  @Field((_type) => StaffPosition)
    position: StaffPosition;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    hired: Date;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime, { nullable: true })
    terminated: Date;

  @Prop({ required: false })
  @Field((_type) => String, { nullable: true })
    photo: string;

  @Prop({ enum: StaffStatus, required: true })
  @Field((_type) => StaffStatus)
    status: StaffStatus;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    created: Date;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    updated: Date;
}

export const StaffSchema = SchemaFactory.createForClass(Staff);
