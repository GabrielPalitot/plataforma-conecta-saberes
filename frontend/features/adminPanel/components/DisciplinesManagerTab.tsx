'use client';

import { useState } from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { usePaginatedSearch } from '@/hooks/use-paginated-search';
import { disciplinesApi } from '@/common/api-client';
import CustomTable, { HeadCell } from '@/components/ui/customTable';
import { DisciplineResponseDto } from '@/lib/generated-api';
import { Order } from '@/common/utils';
import ManagerCard from '@/components/ui/managerCard';
import { Searcher } from '@/components/ui/searcher';
import { CreateDisciplineModal } from './CreateDisciplineModal';

type DisplayDiscipline = Omit<DisciplineResponseDto, 'course' | 'responsibleProfessor'> & {
  course?: string;
  responsibleProfessor?: string;
  collaborationSpacesCount: number;
};

const fetchDisciplines = async (params: { page: number; limit: number; search: string }) => {
  const response = await disciplinesApi.disciplineControllerFind({
    includeCourse: true,
    includedAssignedTo: true,
    page: params.page,
    limit: params.limit,
    search: params.search,
  });
  return response.data.data;
};

const headCells: readonly HeadCell<DisplayDiscipline>[] = [
  { id: 'name', numeric: false, label: 'Nome da Disciplina' },
  { id: 'disciplineCode', numeric: false, label: 'Código' },
  { id: 'course', numeric: false, label: 'Curso' },
  { id: 'responsibleProfessor', numeric: false, label: 'Professor' },
  { id: 'collaborationSpacesCount', numeric: true, label: 'Espaços' },
];

export function DisciplinesManagerTab() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [order, setOrder] = useState<Order>('asc');
  const [orderBy, setOrderBy] = useState<keyof DisciplineResponseDto>('name');

  const {
    data: disciplines,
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
    queryKey: ['admin', 'disciplines'],
    fetcher: fetchDisciplines,
    initialFilters: {},
    initialLimit: 5,
  });

  const rows: DisplayDiscipline[] = disciplines.map((discipline) => ({
    ...discipline,
    course: discipline.course?.name || '—',
    responsibleProfessor: discipline.responsibleProfessor?.name || '—',
    collaborationSpacesCount: discipline.collaborationSpacesCount || 0,
  }));

  const handleRequestSort = (property: keyof DisciplineResponseDto) => {
    setOrder(orderBy === property && order === 'asc' ? 'desc' : 'asc');
    setOrderBy(property);
  };

  return (
    <>
      <ManagerCard
        title="Gestão de Disciplinas"
        subtitle="Gerencia as disciplinas da Plataforma"
        buttonText="Nova Disciplina"
        isAdd={true}
        onButtonClick={() => setIsModalOpen(true)}
      >
        <Box mb={2}>
          <Searcher
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Buscar por disciplina..."
          />
        </Box>
        {isLoading && <CircularProgress />}
        {isError && <Typography color="error">Erro ao carregar as disciplinas.</Typography>}
        {!isLoading && !isError && (
          <CustomTable<DisplayDiscipline>
            headCells={headCells}
            rows={rows}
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
      <CreateDisciplineModal open={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
