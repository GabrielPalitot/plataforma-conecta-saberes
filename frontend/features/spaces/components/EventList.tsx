import { usePaginatedSearch } from '@/hooks/use-paginated-search';
import { fetchSpaceEvents } from '../hooks/use-spaces-query';
import { Box, CircularProgress, Pagination, Stack, Typography } from '@mui/material';
import { Searcher } from '@/components/ui/searcher';
import EventCard from './EventCard';

export default function EventList({ spaceId }: { spaceId: string }) {
  const {
    data: events,
    totalPages,
    isLoading,
    isError,
    page,
    searchQuery,
    handlePageChange,
    handleSearchChange,
  } = usePaginatedSearch({
    queryKey: ['events', { spaceId }, 'list'],
    fetcher: fetchSpaceEvents,
    initialFilters: { spaceId },
    initialLimit: 3,
  });

  return (
    <Stack spacing={2}>
      <Searcher
        value={searchQuery}
        onChange={handleSearchChange}
        placeholder="Buscar por evento..."
      />
      {isLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
          <CircularProgress />
        </Box>
      )}
      {isError && <Typography color="error">Erro ao carregar eventos.</Typography>}
      {events.length > 0 && !isLoading ? (
        events.map((event) => <EventCard key={event.id} props={event} />)
      ) : (
        <Box sx={{ p: 4, textAlign: 'center' }}>
          <Typography>Nenhum evento encontrado.</Typography>
        </Box>
      )}

      {totalPages > 1 && (
        <Pagination
          sx={{ alignSelf: 'center' }}
          count={totalPages}
          page={page}
          onChange={(_, newPage) => handlePageChange(newPage)}
        />
      )}
    </Stack>
  );
}
