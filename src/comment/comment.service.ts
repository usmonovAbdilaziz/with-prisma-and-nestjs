import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { PrismaService } from 'prisma/prisma.servise';
import { handleError, successMessage } from 'src/helpers/response';

@Injectable()
export class CommentService {
  constructor(private prisma: PrismaService) {}
  async create(createCommentDto: CreateCommentDto) {
    try {
      const { postId, authorId } = createCommentDto;
      const author = await this.prisma.user.findUnique({
        where: { id: authorId },
      });
      if (!author) {
        throw new NotFoundException('User not found');
      }
      const post = await this.prisma.post.findUnique({
        where: { id: authorId },
      });
      if (!author) {
        throw new NotFoundException('Post not found');
      }
      const newComment = await this.prisma.comment.create({
        data: createCommentDto,
      });
      return successMessage(newComment, 201);
    } catch (error) {
      handleError(error);
    }
  }

  async findAll() {
    try {
      const comments = await this.prisma.comment.findMany({
        include: { author: true, post: true },
      });
      return successMessage(comments);
    } catch (error) {
      handleError(error);
    }
  }

  async findOne(id: number) {
    try {
      const comment = await this.prisma.comment.findUnique({
        where: { id },
        include: { author: true, post: true },
      });
      if (!comment) {
        throw new NotFoundException('Comment not found');
      }
      return successMessage(comment);
    } catch (error) {
      handleError(error);
    }
  }

  async update(id: number, updateCommentDto: UpdateCommentDto) {
    try {
      const newComment = await this.prisma.comment.update({
        data: updateCommentDto,
        where: { id },
      });
      if (!newComment) {
        throw new NotFoundException('Comment not found');
      }
      return successMessage(newComment);
    } catch (error) {
      handleError(error);
    }
  }

  async remove(id: number) {
    try {
      const commnet = await this.prisma.comment.delete({ where: { id } });
      if (!commnet) {
        throw new NotFoundException('Comment not found');
      }
    } catch (error) {
      handleError(error);
    }
  }
}
