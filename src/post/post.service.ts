import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PrismaService } from 'prisma/prisma.servise';
import { handleError, successMessage } from 'src/helpers/response';
@Injectable()
export class PostService {
  constructor(private prisma: PrismaService) {}
  async create(createPostDto: CreatePostDto) {
    try {
      const { authorId } = createPostDto;
      const user = await this.prisma.user.findUnique({
        where: { id: authorId },
      });

      if (!user) {
        throw new NotFoundException('User not found');
      }
      const newPost = await this.prisma.post.create({ data: createPostDto });
      return successMessage(newPost, 201);
    } catch (error) {
      handleError(error);
    }
  }

  async findAll() {
    try {
      const posts = await this.prisma.post.findMany({
        include: { author: true, Comment: true },
      });
      return successMessage(posts);
    } catch (error) {
      handleError(error);
    }
  }

  async findOne(id: number) {
    try {
      const post = await this.prisma.post.findUnique({
        where: { id },
        include: { author: true, Comment: true },
      });
      if (!post) {
        throw new NotFoundException('Post not found');
      }
      return successMessage(post);
    } catch (error) {
      handleError(error);
    }
  }

  async update(id: number, updatePostDto: UpdatePostDto) {
    try {
      const newPost = await this.prisma.post.update({
        data: updatePostDto,
        where: { id },
      });
      if (!newPost) {
        throw new NotFoundException('Post not found');
      }
      return successMessage(newPost);
    } catch (error) {
      handleError(error);
    }
  }

  async remove(id: number) {
    try {
      const post = await this.prisma.post.delete({
        where: { id },
        include: { author: true, Comment: true },
      });
      if (!post) {
        throw new NotFoundException('Post not found');
      }
      return successMessage(['Deleted post From ID']);
    } catch (error) {
      handleError(error);
    }
  }
}
