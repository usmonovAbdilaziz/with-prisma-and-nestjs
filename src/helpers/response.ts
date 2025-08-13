import {
  BadRequestException,
  InternalServerErrorException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

export const handleError = (error: any) => {
  // Prisma xatolarini ajratish
  if (error.code === 'P2002') {
    // Unique constraint violation
    throw new ConflictException('This record already exists');
  }

  if (error.code === 'P2021') {
    // Table not found
    throw new InternalServerErrorException('Database table not found');
  }

  if (error.status && error.message) {
    // NestJS tashlagan Exception
    throw error;
  }

  if (error.response?.statusCode && error.response?.message) {
    throw new BadRequestException(error.response.message);
  }

  // Default — ichki server xatosi
  throw new InternalServerErrorException(
    error.message || 'Unexpected error occurred',
  );
};

export const successMessage = (data: object, code = 200) => {
  return {
    statusCode: code,
    message: 'success',
    data,
  };
};
