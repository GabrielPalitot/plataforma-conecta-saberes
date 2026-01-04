'use client';

import { useQuery } from '@tanstack/react-query';
import { usersApi, coursesApi } from '@/common/api-client'; // Supondo que você terá um coursesApi
import { UserResponseDtoUserRoleEnum as UserRole } from '@/lib/generated-api';

export const useCoursesQuery = () => {
  return useQuery({
    queryKey: ['courses'],
    queryFn: async () => {
      const response = await coursesApi.courseControllerFindCourses({});
      return response.data.data.data;
    },
  });
};

export const useProfessorsQuery = () => {
  return useQuery({
    queryKey: ['users', 'professors'],
    queryFn: async () => {
      const response = await usersApi.usersControllerFindAllUsers({
        userRoles: [UserRole.Professor, UserRole.Admin],
      });
      return response.data.data.data;
    },
  });
};
