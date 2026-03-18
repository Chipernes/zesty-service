import { ObjectType, Field, GraphQLISODateTime } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ObjectId } from 'mongodb';
import { Document } from 'mongoose';
import { TableSection, TableStatus } from '../../../basics/enums/common.enums';

@Schema()
@ObjectType('Table')
export class Table extends Document {
  constructor(props: Partial<Table>) {
    super();
    Object.assign(this, props);
  }

  @Field(() => String)
  declare _id: ObjectId;

  @Prop({ required: true })
  @Field((_type) => Number)
    number: number;

  @Prop({ required: true })
  @Field((_type) => String)
    name: string;

  @Prop({ enum: TableSection, required: true })
  @Field((_type) => TableSection)
    section: TableSection;

  @Prop({ required: true })
  @Field((_type) => Number)
    capacity: number;

  @Prop({ enum: TableStatus, required: true })
  @Field((_type) => TableStatus)
    status: TableStatus;

  @Prop({ required: false })
  @Field((_type) => String, { nullable: true })
    assignedWaiterId?: ObjectId;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    created: Date;

  @Prop(() => Date)
  @Field(() => GraphQLISODateTime)
    updated: Date;
}

export const TableSchema = SchemaFactory.createForClass(Table);
