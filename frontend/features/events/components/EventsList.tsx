'use client';

import { useMemo } from 'react';
import {
  Box,
  Grid,
  Pagination,
  CircularProgress,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import { ExpandMore } from '@mui/icons-material';
import { usePaginatedSearch } from '@/hooks/use-paginated-search';
import { EventResponseDto } from '@/lib/generated-api';
import { Searcher } from '@/components/ui/searcher';
import { EventCardAll } from './EventCardAll';
import { eventsApi } from '@/common/api-client';
import { useRouter } from 'next/navigation';
import { paths } from '@/common/paths';

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface Filters {}

const fetchEvents = async (params: {
  page: number;
  limit: number;
  search: string;
  filters: Filters;
}) => {
  const response = await eventsApi.eventControllerGetAllEvents({
    page: params.page,
    limit: params.limit,
    search: params.search || undefined,
    includeSpace: true,
  });
  const data = response.data.data.data;
  const total = response.data.data.total;
  const totalPages = response.data.data.totalPages;

  return {
    data: data || [],
    total: total || 0,
    totalPages: totalPages || 0,
    limit: params.limit,
    page: params.page,
  };
};

export function EventsList() {
  const router = useRouter();

  const {
    data: events,
    totalPages,
    isLoading,
    isError,
    page,
    searchQuery,
    handlePageChange,
    handleSearchChange,
  } = usePaginatedSearch<EventResponseDto, Filters>({
    queryKey: ['events'],
    fetcher: fetchEvents,
    initialFilters: {},
    initialLimit: 10,
  });

  const groupedEvents = useMemo(() => {
    const groups: Record<string, { name: string; events: EventResponseDto[] }> = {};
    events.forEach((event) => {
      const spaceId = event.collaborationSpace?.id || 'unknown';
      const spaceName = event.collaborationSpace?.spaceName || 'Sem Espaço';

      if (!groups[spaceId]) {
        groups[spaceId] = { name: spaceName, events: [] };
      }
      groups[spaceId].events.push(event);
    });
    return Object.values(groups);
  }, [events]);

  return (
    <>
      <Box sx={{ padding: '24px', backgroundColor: '#fff', borderBottom: '1px solid #e0e0e0' }}>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Searcher
            placeholder="Buscar eventos..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </Box>
      </Box>

      <Box sx={{ padding: '24px' }}>
        {isLoading ? (
          <Box
            sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '40vh' }}
          >
            <CircularProgress />
          </Box>
        ) : isError ? (
          <Typography sx={{ textAlign: 'center', color: 'error.main' }}>
            Ocorreu um erro ao carregar os eventos.
          </Typography>
        ) : events.length > 0 ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {groupedEvents.map((group) => (
              <Accordion
                key={group.name}
                defaultExpanded
                disableGutters
                elevation={0}
                sx={{
                  border: '1px solid #e0e0e0',
                  borderRadius: '8px !important',
                  '&:before': { display: 'none' },
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMore />}
                  sx={{ backgroundColor: '#f5f5f5', borderRadius: '8px' }}
                >
                  <Typography fontWeight="600">{group.name}</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 2 }}>
                  <Grid container spacing={2}>
                    {group.events.map((event) => (
                      <Grid size={{ xs: 12 }} key={event.id}>
                        <EventCardAll
                          event={event}
                          onClick={() => router.push(paths.events.details(event.id))}
                        />
                      </Grid>
                    ))}
                  </Grid>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        ) : (
          <Typography sx={{ textAlign: 'center', color: 'text.secondary', mt: 4 }}>
            Nenhum evento encontrado.
          </Typography>
        )}
      </Box>

      {totalPages > 1 && !isLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, pb: 4 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, newPage) => handlePageChange(newPage)}
            color="primary"
          />
        </Box>
      )}
    </>
  );
}
