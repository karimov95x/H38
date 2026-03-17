import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsEmail,
  IsOptional,
  MinLength,
  MaxLength,
} from 'class-validator';

export class UpdateUserDto {
  @ApiProperty({
    description: 'Имя пользователя',
    example: 'Джон',
  })
  @IsOptional()
  @IsString({ message: 'Имя должно быть строкой' })
  @MinLength(1, { message: 'Имя не должно быть пустым' })
  @MaxLength(100, { message: 'Имя не должно превышать 100 символов' })
  name?: string;

  @ApiProperty({
    description: 'Email пользователя',
    example: 'john@example.com',
  })
  @IsOptional()
  @IsEmail({}, { message: 'Неправильный формат email' })
  email?: string;
}
