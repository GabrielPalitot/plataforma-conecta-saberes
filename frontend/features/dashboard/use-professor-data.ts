'use client'; // Ou remova se for usar em Server Component

import { useQuery } from '@tanstack/react-query';
import { collaborationSpacesApi, dashboardApi } from '@/common/api-client';
import { useAuth } from '@/hooks/use-auth';

export const useActiveSpaces = () => {
  const { user } = useAuth();
  const creatorId = user?.id;
  return useQuery({
    queryKey: ['professor', 'activeSpaces'],
    queryFn: async () => {
      const response =
        await collaborationSpacesApi.collaborationSpaceControllerFindCollaborationSpaces({
          creatorId: creatorId,
          isActive: true,
          includeDiscipline: true,
        });
      return response.data.data;
    },
  });
};

export const useDashboardQuery = () => {
  return useQuery({
    queryKey: ['professor', 'dashboardData'],
    queryFn: async () => {
      const response = await dashboardApi.dashboardControllerGetDashboardData();
      return response.data;
    },
  });
};

// export const useUpcomingEvents = (spaceIds: string[] | undefined) => {
//   return useQuery({
//     queryKey: ['professor', 'upcomingEvents', spaceIds], // Chave inclui os IDs para re-fetching
//     queryFn: async () => {
//       if (!spaceIds || spaceIds.length === 0) {
//         return []; // Não busca se não houver espaços
//       }
//       // Adapte esta chamada para o seu endpoint real
//       const response = await eventsApi.eventsControllerFindAll({
//           upcoming: true,
//           spaceIds: spaceIds.join(','), // Exemplo de como passar múltiplos IDs
//       });
//       return response.data.data; // Retorna a lista de EventResponseDto[]
//     },
//     enabled: !!spaceIds && spaceIds.length > 0, // Só executa a query se houver spaceIds
//   });
// };
