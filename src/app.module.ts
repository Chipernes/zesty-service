import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { GraphQLModule } from '@nestjs/graphql';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './modules/auth/auth.module';
import { IpWhitelistGuard } from './modules/auth/guards/ip-whitelist/ip-whitelist.guard';
import { UploadModule } from './modules/upload/upload.module';
import { ZestyModule } from './modules/zesty/zesty.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true,
      playground: true,
      introspection: true,
      context: ({ req, res }) => ({ req, res }),
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        return {
          uri: configService.get<string>('MONGODB_URI'),
          dbName: 'zesty',
        };
      },
      inject: [ConfigService],
    }),
    ZestyModule,
    AuthModule,
    UploadModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: IpWhitelistGuard,
    },
  ],
})
export class AppModule {}
