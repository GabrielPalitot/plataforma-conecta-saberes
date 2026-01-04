'use client';

import { useState } from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { usePaginatedSearch } from '@/hooks/use-paginated-search';
import { coursesApi } from '@/common/api-client';
import CustomTable, { HeadCell } from '@/components/ui/customTable';
import { CourseResponseDto } from '@/lib/generated-api';
import { Order } from '@/common/utils';
import ManagerCard from '@/components/ui/managerCard';
import { Searcher } from '@/components/ui/searcher';
import { CreateCourseModal } from './CreateCourseModal';

const fetchCourses = async (params: { page: number; limit: number; search: string }) => {
  const response = await coursesApi.courseControllerFindCourses({
    page: params.page,
    limit: params.limit,
    search: params.search,
  });
  return response.data.data;
};

const headCells: readonly HeadCell<CourseResponseDto>[] = [
  { id: 'name', numeric: false, label: 'Nome do Curso' },
  { id: 'courseCode', numeric: false, label: 'Código' },
  { id: 'disciplineCount', numeric: true, label: 'Disciplinas' },
];

export function CoursesManagerTab() {
  const [order, setOrder] = useState<Order>('asc');
  const [orderBy, setOrderBy] = useState<keyof CourseResponseDto>('name');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    data: courses,
    total,
    isLoading,
    isError,
    page,
    limit,
    searchQuery,
    handlePageChange,
    handleSearchChange,
    handleLimitChange,
  } = usePaginatedSearch({
    queryKey: ['admin', 'courses'],
    fetcher: fetchCourses,
    initialFilters: {},
    initialLimit: 5,
  });

  const handleRequestSort = (property: keyof CourseResponseDto) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  return (
    <>
      <ManagerCard
        title="Gestão de Cursos"
        subtitle="Gerencia os cursos da Plataforma"
        buttonText="Novo Curso"
        onButtonClick={() => setIsModalOpen(true)}
        isAdd={true}
      >
        <Box mb={2}>
          <Searcher
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Buscar por curso..."
          />
        </Box>
        {isLoading && <CircularProgress />}
        {isError && <Typography color="error">Erro ao carregar os cursos.</Typography>}
        {!isLoading && !isError && (
          <CustomTable<CourseResponseDto>
            headCells={headCells}
            rows={courses}
            totalRows={total}
            page={page - 1}
            onPageChange={(newPage) => handlePageChange(newPage + 1)}
            rowsPerPage={limit}
            onRowsPerPageChange={handleLimitChange}
            order={order}
            orderBy={orderBy}
            onRequestSort={handleRequestSort}
          />
        )}
      </ManagerCard>
      <CreateCourseModal open={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
