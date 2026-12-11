import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'Salma' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'salma@example.com' })
  @IsEmail()
  email: string;
}