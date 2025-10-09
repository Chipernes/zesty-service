import { Field, ObjectType } from '@nestjs/graphql';
import { UserRole } from '../../basics/enums/common.enums';

export type AuthJwtPyLoad = {
  sub: {
    userId: string;
  };
};

export type JwtUser = {
  userId: string;
  role: UserRole;
};

@ObjectType()
export class AuthPayload {
  @Field(() => String)
    userId: string;

  @Field(() => UserRole)
    role: UserRole;

  @Field()
    accessToken: string;

  @Field()
    refreshToken?: string;
}

@ObjectType()
export class RefreshPayload {
  @Field()
    accessToken: string;
}
