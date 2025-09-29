import { Body, Controller, Post, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create.user.dto';
import { Response } from 'express';
import { LoginUserDto } from './dto/login.user.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(
    @Body() body: CreateUserDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const data = await this.authService.register(body);
    res.cookie('token', data.token, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      maxAge: 4.05 * 3600 * 1000,
    });
    return data;
  }

  @Post('login')
  async login(
    @Body() body: LoginUserDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const data = await this.authService.login(body);
    res.cookie('token', data?.token, {
      sameSite: 'lax',
      secure: false,
      httpOnly: true,
      maxAge: 4.05 * 3600 * 1000,
    });
    return data;
  }
}
