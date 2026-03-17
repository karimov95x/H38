import { ApiProperty } from '@nestjs/swagger/dist/decorators/api-property.decorator';
import { IsString, IsOptional, MinLength, MaxLength } from 'class-validator';

export class UpdateBoardDto {
  @ApiProperty({
    description: 'Название доски',
    example: 'Проект A',
  })
  @IsOptional()
  @IsString({ message: 'Название доски должно быть строкой' })
  @MinLength(1, { message: 'Название доски не должно быть пустым' })
  @MaxLength(100, {
    message: 'Название доски не должно превышать 100 символов',
  })
  title?: string;
}
