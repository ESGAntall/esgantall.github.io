import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import mongoose from 'mongoose';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(DatabaseService.name);
  public isConnected = false;

  constructor(private readonly config: ConfigService) {}

  async onModuleInit() {
    const uri = this.config.get<string>('MONGODB_URI')?.trim();
    if (!uri) {
      this.logger.warn(
        'MONGODB_URI not configured — running in graceful memory-fallback mode.'
      );
      return;
    }
    try {
      await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 5000,
      });
      this.isConnected = true;
      this.logger.log('Connected to MongoDB Atlas successfully.');
    } catch (err) {
      this.isConnected = false;
      this.logger.error(
        `MongoDB Atlas connection failed; falling back to memory store: ${(err as Error).message}`
      );
    }
  }

  async onModuleDestroy() {
    if (this.isConnected) {
      await mongoose.disconnect();
    }
  }

  getStatus(): 'connected' | 'memory-fallback' {
    return this.isConnected && mongoose.connection.readyState === 1
      ? 'connected'
      : 'memory-fallback';
  }
}
