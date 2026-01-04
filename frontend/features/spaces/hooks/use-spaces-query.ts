'use client';
import { useQuery } from '@tanstack/react-query';
import { collaborationSpacesApi, disciplinesApi, eventsApi } from '@/common/api-client';
import { AxiosError } from 'axios';

interface UseSpacesQueryOptions {
  page: number;
  limit: number;
  search?: string;
  courseId?: string;
  assignedTo?: string;
}

export const useSpaceDetails = (spaceId: string) => {
  const spaceQuery = useQuery({
    queryKey: ['spaceDetails', spaceId],
    queryFn: () =>
      collaborationSpacesApi.collaborationSpaceControllerFindCollaborationSpaceById({
        id: spaceId,
      }),
    enabled: !!spaceId,
    retry: (failureCount, error) => {
      if (error instanceof AxiosError && error.response) {
        const status = error.response.status;
        if (status === 403 || status === 404) {
          return false;
        }
      }
      return failureCount < 2;
    },
  });

  const upcomingEventsQuery = useQuery({
    queryKey: ['events', { spaceId }, 'upcoming'],
    queryFn: () => eventsApi.eventControllerGetAllEvents({ spaceId, limit: 3, onlyUpcoming: true }),
    enabled: !!spaceId,
    retry: (failureCount, error) => {
      if (
        error instanceof AxiosError &&
        (error.response?.status === 403 || error.response?.status === 404)
      )
        return false;
      return failureCount < 2;
    },
  });

  return {
    space: spaceQuery.data?.data.data,
    upcomingEvents: upcomingEventsQuery.data?.data.data.data,
    isLoading: spaceQuery.isLoading || upcomingEventsQuery.isLoading,
    isError: spaceQuery.isError || upcomingEventsQuery.isError,
    error: spaceQuery.error || upcomingEventsQuery.error,
  };
};

export const useSpaceStatsQuery = (spaceId: string) => {
  const statsQuery = useQuery({
    queryKey: ['spaceStats', spaceId],
    queryFn: () =>
      collaborationSpacesApi.collaborationSpaceControllerGetSpaceStats({
        id: spaceId,
      }),
    enabled: !!spaceId,
    retry: (failureCount, error) => {
      if (error instanceof AxiosError && error.response) {
        const status = error.response.status;
        if (status === 403 || status === 404) {
          return false;
        }
      }
      return failureCount < 2;
    },
  });

  return statsQuery;
};

export const fetchSpaceEvents = async (params: {
  page: number;
  limit: number;
  search: string;
  filters: { spaceId: string };
}) => {
  const response = await eventsApi.eventControllerGetAllEvents({
    spaceId: params.filters.spaceId,
    page: params.page,
    limit: params.limit,
    search: params.search,
  });
  return response.data.data;
};

export const useFilteredDisciplinesQuery = (courseId?: string) => {
  return useQuery({
    queryKey: ['disciplines', courseId],
    queryFn: async () => {
      if (!courseId) return [];

      const response = await disciplinesApi.disciplineControllerFind({
        courseId: courseId,
      });
      return response.data.data.data;
    },
    enabled: !!courseId,
    retry: (failureCount, error) => {
      if (error instanceof AxiosError && error.response) {
        const status = error.response.status;
        if (status === 403 || status === 404) {
          return false;
        }
      }
      return failureCount < 2;
    },
  });
};

export const useSpacesQuery = (options: UseSpacesQueryOptions) => {
  const { page, limit, search, courseId, assignedTo } = options;

  return useQuery({
    queryKey: ['collaborationSpaces', { page, limit, search, courseId, assignedTo }],
    queryFn: async () => {
      const response =
        await collaborationSpacesApi.collaborationSpaceControllerFindCollaborationSpaces({
          page,
          limit,
          search: search || undefined,
          courseId: courseId || undefined,
          creatorId: assignedTo || undefined,
          isActive: true,
          includeCreator: true,
          includeDiscipline: true,
          includeNextEvent: true,
        });
      return response.data;
    },
  });
};
