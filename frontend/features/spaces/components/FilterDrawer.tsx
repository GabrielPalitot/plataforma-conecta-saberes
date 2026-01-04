'use client';

import {
  Box,
  Button,
  Drawer,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import { useCoursesQuery, useProfessorsQuery } from '@/features/filters/use-filter-options';
import { useState } from 'react';

export interface Filters {
  courseId: string;
  assignedTo: string;
}

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  activeFilters: Filters;
  onApply: (filters: Filters) => void;
  onClear: () => void;
}

export function FilterDrawer({
  open,
  onClose,
  activeFilters,
  onApply,
  onClear,
}: FilterDrawerProps) {
  const [localFilters, setLocalFilters] = useState<Filters>(activeFilters);
  const { data: courses, isLoading: isLoadingCourses } = useCoursesQuery();
  const { data: professors, isLoading: isLoadingProfessors } = useProfessorsQuery();

  const handleFilterChange = (name: keyof Filters, value: string) => {
    setLocalFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleApply = () => {
    onApply(localFilters);
    onClose();
  };

  const handleClear = () => {
    const clearedFilters = { courseId: '', assignedTo: '' };
    setLocalFilters(clearedFilters);
    onClear();
    onClose();
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 320, p: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">Filtros</Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Stack>

        <Stack spacing={3} sx={{ mt: 3 }}>
          <FormControl fullWidth>
            <InputLabel id="course-filter-label">Curso</InputLabel>
            <Select
              labelId="course-filter-label"
              value={localFilters.courseId}
              label="Curso"
              onChange={(e) => handleFilterChange('courseId', e.target.value)}
              disabled={isLoadingCourses}
            >
              <MenuItem value="">
                <em>Todos os Cursos</em>
              </MenuItem>
              {courses?.map((course) => (
                <MenuItem key={course.id} value={course.id}>
                  {course.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel id="professor-filter-label">Professor Responsável</InputLabel>
            <Select
              labelId="professor-filter-label"
              value={localFilters.assignedTo}
              label="Professor Responsável"
              onChange={(e) => handleFilterChange('assignedTo', e.target.value)}
              disabled={isLoadingProfessors}
            >
              <MenuItem value="">
                <em>Todos os Professores</em>
              </MenuItem>
              {professors?.map((prof) => (
                <MenuItem key={prof.id} value={prof.id}>
                  {prof.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>

        <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
          <Button variant="outlined" fullWidth onClick={handleClear}>
            Limpar
          </Button>
          <Button variant="contained" fullWidth onClick={handleApply}>
            Aplicar
          </Button>
        </Stack>
      </Box>
    </Drawer>
  );
}
