import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'prisma/prisma.servise';
import { handleError, successMessage } from 'src/helpers/response';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}
  async create(createUserDto: CreateUserDto) {
    try {
      const { email } = createUserDto;
      const emailExists = await this.prisma.user.findUnique({
        where: { email },
      });
      if (emailExists) {
        throw new ConflictException('This email already exists');
      }
      const newUser = await this.prisma.user.create({ data: createUserDto });
      return successMessage(newUser, 201);
    } catch (error) {
      handleError(error);
    }
  }

  async findAll() {
    try {
      const users = await this.prisma.user.findMany({
        include: { Post: true, Comment: true },
      });
      return successMessage(users);
    } catch (error) {
      handleError(error);
    }
  }

  async findOne(id: number) {
    try {
      const user1 = await this.prisma.user.findUnique({
        where: { id },
        include: { Post: true, Comment: true },
      });
      if (!user1) {
        throw new NotFoundException('User not found');
      }
      return successMessage(user1);
    } catch (error) {
      handleError(error);
    }
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    try {
      const newUser = await this.prisma.user.update({
        data: updateUserDto,
        where: { id },
      });
      if (!newUser) {
        throw new NotFoundException('User not found');
      }
      return successMessage(newUser);
    } catch (error) {
      handleError(error);
    }
  }

  async remove(id: number) {
    try {
      const user = await this.prisma.user.delete({
        where: { id },
        include: { Post: true, Comment: true },
      });
      if (!user) {
        throw new NotFoundException('User not found');
      }
      return successMessage(['Deleted User from ID']);
    } catch (error) {
      handleError(error);
    }
  }
}
