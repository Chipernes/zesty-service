import { ObjectType, Field, GraphQLISODateTime } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ObjectId } from 'mongodb';
import { Document } from 'mongoose';
import { UserRole } from '../../../basics/enums/common.enums';

@Schema()
@ObjectType('User')
export class User extends Document {
  constructor(props: Partial<User>) {
    super();
    Object.assign(this, props);
  }

  @Field(() => String)
  declare _id: ObjectId;

  @Prop({ required: true })
  @Field((_type) => String)
    email: string;

  @Prop({ required: true })
  @Field((_type) => String)
    login: string;

  @Prop({ required: true })
    password: string;

  @Field(() => UserRole)
  @Prop({ enum: UserRole, default: UserRole.GUEST })
    role: UserRole;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    created: Date;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    updated: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
