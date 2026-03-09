import { Injectable, NotFoundException } from '@nestjs/common';
import { TaskStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskDto } from './create-task.dto';
import { UpdateTaskDto } from './update-task.dto';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateTaskDto) {
    return this.prisma.task.create({
      data,
      include: { board: true, user: true },
    });
  }

  async findAll() {
    return this.prisma.task.findMany({
      include: { board: true, user: true },
    });
  }

  async findById(id: string) {
    const task = await this.prisma.task.findUnique({
      where: { id },
      include: { board: true, user: true },
    });
    if (!task) {
      throw new NotFoundException('Task not found');
    }
    return task;
  }

  async findByBoardId(boardId: string) {
    return this.prisma.task.findMany({
      where: { boardId },
      include: { board: true, user: true },
    });
  }

  async findByUserId(userId: string) {
    return this.prisma.task.findMany({
      where: { userId },
      include: { board: true, user: true },
    });
  }

  async findByStatus(status: TaskStatus) {
    return this.prisma.task.findMany({
      where: { status },
      include: { board: true, user: true },
    });
  }

  async update(id: string, data: UpdateTaskDto) {
    await this.findById(id);
    return this.prisma.task.update({
      where: { id },
      data,
      include: { board: true, user: true },
    });
  }

  async delete(id: string) {
    await this.findById(id);
    return this.prisma.task.delete({
      where: { id },
      include: { board: true, user: true },
    });
  }
}
