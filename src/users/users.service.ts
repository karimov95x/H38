import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateUserDto) {
    return this.prisma.user.create({
      data,
      include: { tasks: true },
    });
  }

  async findAll() {
    return this.prisma.user.findMany({
      include: { tasks: true },
    });
  }

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: { tasks: true },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
      include: { tasks: true },
    });
  }

  async getProfile(id: string) {
   const user = await this.prisma.user.findUnique({
     where: { id },
     select: {
       id: true,
       email: true,
       name: true,
       role: true,
       createdAt: true,
       tasks: {
         select: {
            id: true,
            title: true,
            description: true,
            status: true,
            createdAt: true,
         },
         orderBy: { createdAt: 'desc' },
       },
     },
   });


   if (!user) throw new NotFoundException('Пользователь не найден');
   return user;
 }


  async update(id: string, data: UpdateUserDto) {
    await this.findById(id);
    return this.prisma.user.update({
      where: { id },
      data,
      include: { tasks: true },
    });
  }

  async delete(id: string) {
    await this.findById(id);
    return this.prisma.user.delete({
      where: { id },
      include: { tasks: true },
    });
  }
}
