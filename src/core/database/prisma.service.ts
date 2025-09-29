import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private logger = new Logger(PrismaService.name);
  async onModuleInit() {
    try {
      this.$connect();
      this.logger.log('Prisma connected');
    } catch (error) {
      this.logger.error(error);
    }
  }

  async onModuleDestroy() {
    try {
      this.$disconnect();
      this.logger.log('Prisma disconnected');
    } catch (error) {
      this.logger.error(error);
    }
  }
}
