import { IsEmail, IsNotEmpty, IsNumber, IsString, Max } from 'class-validator';

export class createUserDto {
  @IsString()
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsNumber()
  @Max(120)
  edad: number;
}
