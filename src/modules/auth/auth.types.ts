import { Field, ObjectType } from '@nestjs/graphql';
import { UserRole } from '../../basics/enums/common.enums';

export type AuthJwtPyLoad = {
  sub: {
    userId: number;
  };
};

@ObjectType()
export class AuthPayload {
  @Field(() => String)
    userId: string;

  @Field(() => UserRole)
    role: UserRole;

  @Field()
    accessToken: string;
}
