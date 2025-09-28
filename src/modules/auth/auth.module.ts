import { Module } from '@nestjs/common';
import { getConnectionToken, MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from '../zesty/user/user.entity';
import { AuthResolver } from './auth.resolver';
import { AuthService } from './auth.service';
import { AuthActions } from './auth.actions';

@Module({
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: User.name,
        useFactory: async () => {
          return UserSchema;
        },
        inject: [getConnectionToken('Database')],
      },
    ]),
    MongooseModule.forFeature([
      {
        name: User.name,
        schema: UserSchema,
      },
    ]),
  ],
  providers: [
    AuthResolver, AuthService, AuthActions,
  ],
})

export class AuthModule {}
