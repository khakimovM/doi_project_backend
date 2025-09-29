import { Body, Controller, Post } from '@nestjs/common';
import { EmailService } from './email.service';
import { SendEmailDto } from './dto/send.email.dto';

@Controller('email')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  // @Post('send')
  // async sendmail(@Body() body: SendEmailDto) {
  //   await this.emailService.sendVerificationCode(body);
  //   return { message: 'seuccessfull' };
  // }
}
