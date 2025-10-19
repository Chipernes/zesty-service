import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { getConnectionToken, MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from '../zesty/user/user.entity';
import { ZestyModule } from '../zesty/zesty.module';
import { AuthResolver } from './auth.resolver';
import { AuthService } from './auth.service';
import refreshJwtConfig from './config/refresh-jwt.config';
import { JwtStrategy } from './strategies/jwt.strategy';
import { RefreshJwtStrategy } from './strategies/refresh.strategy';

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
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: configService.get<string>('JWT_EXPIRES_IN'),
        },
      }),
    }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('REFRESH_JWT_SECRET'),
        expiresIn: configService.get<string>('REFRESH_JWT_EXPIRES_IN'),
      }),
    }),
    ConfigModule.forFeature(refreshJwtConfig),
    ZestyModule,
  ],
  providers: [
    AuthResolver, AuthService,
    JwtStrategy, RefreshJwtStrategy,
  ],
})

export class AuthModule {}
