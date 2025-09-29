import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { ConfigService } from '@nestjs/config';
import bcrypt from 'bcrypt';

@Injectable()
export class SeederService implements OnModuleInit {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}
  private logger = new Logger(SeederService.name);

  async onModuleInit() {
    try {
      await this.seedAdmin();
      this.logger.log('seeder ishladi');
    } catch (error) {
      this.logger.error('seeder', error);
    }
  }
  async seedAdmin() {
    this.logger.log('admin seeder started');

    const email = this.configService.get('SP_EMAIL');
    const username = this.configService.get('SP_USERNAME');
    const password = this.configService.get('SP_PASSWORD');

    const findAdmin = await this.prisma.user.findFirst({ where: { email } });

    if (!findAdmin) {
      const hashedPassword = await bcrypt.hash(password, 12);
      const admin = await this.prisma.user.create({
        data: { email, password: hashedPassword, username, role: 'ADMIN' },
      });
      await this.prisma.profile.create({ data: { userId: admin.id } });

      this.logger.log('SuperAdmin created');
    } else {
      this.logger.warn('admin already existed');
    }
  }
}
