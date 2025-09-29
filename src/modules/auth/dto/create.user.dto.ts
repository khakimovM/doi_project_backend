import { IsEmail, IsString, IsStrongPassword, Min } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  @IsString()
  email: string;

  @IsString()
  username: string;

  @IsStrongPassword()
  @IsString()
  password: string;
}
