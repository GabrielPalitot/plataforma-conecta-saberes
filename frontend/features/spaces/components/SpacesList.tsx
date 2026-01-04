'use client';

import { useState } from 'react';
import { Box, Button, Grid, Pagination, CircularProgress, Typography } from '@mui/material';
import { Tune as TuneIcon } from '@mui/icons-material';
import { usePaginatedSearch } from '@/hooks/use-paginated-search';
import { CollaborationSpaceResponseDto } from '@/lib/generated-api';
import { FilterDrawer, Filters } from './FilterDrawer';
import { Searcher } from '@/components/ui/searcher';
import CollaborationCardWithUpcomingEvent from './collaborationCardWithUpcomingEvent';
import { collaborationSpacesApi } from '@/common/api-client';

type SpacesListMode = 'all' | 'mine';

const fetchSpaces = async (params: {
  page: number;
  limit: number;
  search: string;
  filters: Filters;
  mode: SpacesListMode;
}) => {
  const response = await collaborationSpacesApi.collaborationSpaceControllerFindCollaborationSpaces(
    {
      page: params.page,
      limit: params.limit,
      search: params.search || undefined,
      courseId: params.filters.courseId || undefined,
      creatorId: params.filters.assignedTo || undefined,
      memberId: params.mode === 'mine' ? 'me' : undefined,
      isActive: true,
      includeCreator: true,
      includeDiscipline: true,
      includeNextEvent: true,
    },
  );
  return response.data.data;
};

interface SpacesListProps {
  mode: SpacesListMode;
}

export function SpacesList({ mode }: SpacesListProps) {
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const {
    data: spaces,
    totalPages,
    isLoading,
    isError,
    page,
    searchQuery,
    filters,
    handlePageChange,
    handleSearchChange,
    handleFilterChange,
  } = usePaginatedSearch<CollaborationSpaceResponseDto, Filters>({
    queryKey: ['collaborationSpaces', mode],
    fetcher: (params) => fetchSpaces({ ...params, mode }),
    initialFilters: { courseId: '', assignedTo: '' },
  });

  const handleApplyFilters = (newFilters: Filters) => {
    handleFilterChange(newFilters);
    setIsFilterDrawerOpen(false);
  };

  const handleClearFilters = () => {
    handleFilterChange({ courseId: '', assignedTo: '' });
    setIsFilterDrawerOpen(false);
  };

  return (
    <>
      <Box sx={{ padding: '24px', backgroundColor: '#fff', borderBottom: '1px solid #e0e0e0' }}>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Searcher
            placeholder="Buscar espaços por nome, disciplina ou curso..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <Button
            variant="outlined"
            startIcon={<TuneIcon />}
            size="small"
            onClick={() => setIsFilterDrawerOpen(true)}
          >
            Filtros
          </Button>
        </Box>
        <FilterDrawer
          open={isFilterDrawerOpen}
          onClose={() => setIsFilterDrawerOpen(false)}
          onApply={handleApplyFilters}
          onClear={handleClearFilters}
          activeFilters={filters}
        />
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
            Ocorreu um erro ao carregar os espaços.
          </Typography>
        ) : spaces.length > 0 ? (
          <Grid container spacing={3}>
            {spaces.map((space) => (
              <CollaborationCardWithUpcomingEvent key={space.id} {...space} />
            ))}
          </Grid>
        ) : (
          <Typography sx={{ textAlign: 'center', color: 'text.secondary', mt: 4 }}>
            Nenhum espaço de colaboração encontrado.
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
