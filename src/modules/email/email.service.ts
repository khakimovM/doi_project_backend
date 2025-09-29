import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  constructor(private readonly configService: ConfigService) {}
  logger = new Logger(EmailService.name);
  emailTransport() {
    const transporter = nodemailer.createTransport({
      host: this.configService.get('SMTP_HOST'),
      port: this.configService.get('SMTP_PORT'),
      secure: false,
      auth: {
        user: this.configService.get('SMTP_USER'),
        pass: this.configService.get('SMTP_PASS'),
      },
    });

    return transporter;
  }

  async sendEmail(recipient: string, username: string) {
    const transport = this.emailTransport();
    const options: nodemailer.SendMailOptions = {
      from: this.configService.get('SMTP_USER'),
      to: recipient,
      subject: `Dear ${username}`,
      html: `
  <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: auto; border: 1px solid #eee; border-radius: 8px; padding: 20px;">
    <h2 style="color: #4CAF50; text-align: center;">🎉 Welcome, ${username}!</h2>
    <p>Dear <b>${username}</b>,</p>
    <p>
      Congratulations! 🎓 You have successfully registered with the 
      <b style="color: #4CAF50;">${process.env.COMPANY_NAME}</b> program.
    </p>
    <p>
      We are excited to have you on board and wish you success in your 
      future endeavors.
    </p>
    <hr style="margin: 20px 0;" />
    <p style="font-size: 14px; color: #777; text-align: center;">
      🚀 Best regards, <br />
      <b>${process.env.COMPANY_NAME} Team</b>
    </p>
  </div>
`,
    };

    try {
      await transport.sendMail(options);
      this.logger.log('email sende successfully');
    } catch (error) {
      this.logger.warn('error sending mail: ', error);
    }
  }
}
