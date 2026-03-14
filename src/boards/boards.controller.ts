import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Delete,
  Patch,
  ParseUUIDPipe,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { BoardsService } from './boards.service';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from 'src/auth/enums/role.enum';

@ApiTags('Boards')
@Controller('boards')
export class BoardsController {
  constructor(private boardsService: BoardsService) {}

  @ApiOperation({ summary: 'Создать новую доску' })
  @ApiResponse({ status: 201, description: 'Доска успешно создана' })
  @ApiResponse({ status: 400, description: 'Некорректные данные' })
  @Roles(Role.ADMIN)
  @Post()
  create(@Body() createBoardDto: CreateBoardDto) {
    return this.boardsService.create(createBoardDto);
  }

  @ApiOperation({ summary: 'Получить все доски' })
  @ApiResponse({ status: 200, description: 'Список досок успешно получен' })
  @ApiQuery({
    name: 'includeTasks',
    required: false,
    description: 'Включать ли задачи в ответ',
  })
  @Get()
  findAll() {
    return this.boardsService.findAll();
  }

  @ApiOperation({ summary: 'Получить доску по ID' })
  @ApiResponse({ status: 200, description: 'Доска успешно получена' })
  @ApiResponse({ status: 404, description: 'Доска не найдена' })
  @ApiParam({ name: 'id', type: String, description: 'ID доски (UUID)' })
  @Get(':id')
  findById(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.boardsService.findById(id);
  }

  @ApiOperation({ summary: 'Обновить доску по ID' })
  @ApiResponse({ status: 200, description: 'Доска успешно обновлена' })
  @ApiResponse({ status: 404, description: 'Доска не найдена' })
  @ApiParam({ name: 'id', type: String, description: 'ID доски (UUID)' })
  @Roles(Role.ADMIN)
  @Patch(':id')
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateBoardDto,
  ) {
    return this.boardsService.update(id, dto);
  }

  @ApiOperation({ summary: 'Удалить доску по ID' })
  @ApiResponse({ status: 200, description: 'Доска успешно удалена' })
  @ApiResponse({ status: 404, description: 'Доска не найдена' })
  @ApiParam({ name: 'id', type: String, description: 'ID доски (UUID)' })
  @Roles(Role.ADMIN)
  @Delete(':id')
  delete(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.boardsService.delete(id);
  }
}
