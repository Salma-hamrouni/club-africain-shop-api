import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Maillot Officiel 26/27' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({ example: 'Maillot de match rouge et blanc' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 159 })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ example: 50 })
  @IsInt()
  @Min(0)
  stock: number;

  @ApiProperty({ example: 'Tenues de match' })
  @IsString()
  @IsNotEmpty()
  category: string;
}