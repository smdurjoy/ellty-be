import { ConfigService } from '@nestjs/config';
import { MongooseModuleOptions } from '@nestjs/mongoose';

export const getDatabaseConfig = (
  configService: ConfigService,
): MongooseModuleOptions => ({
  uri: configService.get<string>('database.uri'),
  dbName: configService.get<string>('database.name'),
  // Connection pool settings for production
  maxPoolSize: 10,
  minPoolSize: 2,
  // Timeout settings
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  // Automatic index creation (disable in production for performance)
  autoIndex: configService.get<string>('nodeEnv') === 'development',
});
