import { UserResponseDto } from '@/lib/generated-api';

export const hasPermToCreateSpaces = (user: UserResponseDto) => {
  return user.userRole === 'PROFESSOR' || user.userRole === 'ADMIN';
};
