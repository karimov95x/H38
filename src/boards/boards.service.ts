import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';

@Injectable()
export class BoardsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateBoardDto) {
    return this.prisma.board.create({
      data,
      include: { tasks: true },
    });
  }

  async findAll() {
    return this.prisma.board.findMany({
      include: { tasks: true },
    });
  }

  async findById(id: string) {
    const board = await this.prisma.board.findUnique({
      where: { id },
      include: { tasks: true },
    });
    if (!board) {
      throw new NotFoundException('Board not found');
    }
    return board;
  }

  async update(id: string, data: UpdateBoardDto) {
    const board = await this.findById(id);
    return this.prisma.board.update({
      where: { id },
      data,
      include: { tasks: true },
    });
  }

  async delete(id: string) {
    const board = await this.findById(id);
    return this.prisma.board.delete({
      where: { id },
      include: { tasks: true },
    });
  }
}
