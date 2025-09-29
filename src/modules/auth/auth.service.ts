import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from './dto/create.user.dto';
import { PrismaService } from 'src/core/database/prisma.service';
import bcrypt from 'bcrypt';
import { EmailService } from '../email/email.service';
import { LoginUserDto } from './dto/login.user.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwt: JwtService,
    private readonly prisma: PrismaService,
    private readonly emailService: EmailService,
  ) {}
  logger = new Logger(AuthService.name);
  async register(data: CreateUserDto) {
    const checkEmail = await this.prisma.user.findFirst({
      where: { email: data.email },
    });
    if (checkEmail) throw new ConflictException('This email already existed !');
    const checkUsername = await this.prisma.user.findFirst({
      where: { username: data.username },
    });
    if (checkUsername)
      throw new ConflictException('This username already existed !');

    const hashedPassword = await bcrypt.hash(data.password, 12);

    const { password, ...newUser } = await this.prisma.user.create({
      data: { ...data, password: hashedPassword },
    });

    await this.prisma.profile.create({ data: { userId: newUser.id } });
    await this.emailService.sendEmail(newUser.email, newUser.username);

    const token = await this.jwt.signAsync({ userId: newUser.id });

    return {
      message: 'you are successfully registrated',
      token,
      data: { ...newUser },
    };
  }
  async login(data: LoginUserDto) {
    const findEmail = await this.prisma.user.findFirst({
      where: { email: data.email },
    });
    if (!findEmail) throw new NotFoundException('User not found !');

    const compare = await bcrypt.compare(data.password, findEmail.password);
    if (!compare) throw new UnauthorizedException('password incorrect !');
    const token = await this.jwt.signAsync({ userId: findEmail.id });
    return { message: 'success', token };
  }
}
