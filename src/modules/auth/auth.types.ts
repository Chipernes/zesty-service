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
export class AuthResponse {
  @Field(() => String)
    userId: string;

  @Field(() => UserRole)
    role: UserRole;

  @Field()
    accessToken: string;
}

@ObjectType()
export class RefreshResponse {
  @Field()
    accessToken: string;
}
