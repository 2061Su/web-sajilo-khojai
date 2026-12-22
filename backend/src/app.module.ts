import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [
    // Mongo Module (env-driven, matching classwork)
    MongooseModule.forRoot(
      process.env.MONGO_URI ?? 'mongodb://127.0.0.1:27017/sajilo-khojai',
    ),
    UsersModule,
  ],
})
export class AppModule {}