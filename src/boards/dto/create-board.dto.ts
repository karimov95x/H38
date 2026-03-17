import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength, MaxLength } from 'class-validator';

export class CreateBoardDto {
  @ApiProperty({
    description: 'Название доски',
    example: 'Обучение Full Stack Development',
  })
  @IsNotEmpty({ message: 'Название доски не должно быть пустым' })
  @IsString({ message: 'Название доски должно быть строкой' })
  @MinLength(1, { message: 'Название доски не должно быть пустым' })
  @MaxLength(100, {
    message: 'Название доски не должно превышать 100 символов',
  })
  title: string;
}
