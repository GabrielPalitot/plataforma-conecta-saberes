'use client';

import { Box, Button, MenuItem, Select, Stack, ToggleButton, ToggleButtonGroup } from '@mui/material';
import { CreateNewFolder, FilterList, CloudUpload, ViewList, ViewModule } from '@mui/icons-material';
import { Searcher } from '@/components/ui/searcher';
import { useState } from 'react';

interface RepositoryToolbarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onUploadClick?: () => void;
  onCreateCategoryClick?: () => void;
  canManage: boolean;
  viewMode: 'list' | 'grid';
  onViewModeChange: (mode: 'list' | 'grid') => void;
}




export function RepositoryToolbar({
  searchTerm,
  onSearchChange,
  onUploadClick,
  onCreateCategoryClick,
  canManage,
  viewMode,
  onViewModeChange,
}: RepositoryToolbarProps) {

  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={2}
      alignItems={{ xs: 'stretch', md: 'center' }}
      sx={{ mb: 3 }}
    >
      {canManage && (
        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            startIcon={<CloudUpload />}
            sx={{
              textTransform: 'none',
              fontWeight: 600,
              bgcolor: 'grey.900',
              '&:hover': {
                bgcolor: 'grey.800',
              },
              whiteSpace: 'nowrap'
            }}
            onClick={onUploadClick}
          >
            Fazer Upload
          </Button>

          <Button
            variant="outlined"
            startIcon={<CreateNewFolder />}
            sx={{ textTransform: 'none', fontWeight: 600, bgcolor: 'background.paper', whiteSpace: 'nowrap' }}
            onClick={onCreateCategoryClick}
          >
            Nova Pasta
          </Button>
        </Stack>
      )}

      <Box sx={{ flex: 1 }}>
        <Searcher value={searchTerm} onChange={onSearchChange} placeholder="Buscar arquivos..." />
      </Box>

      <ToggleButtonGroup
        value={viewMode}
        exclusive
        onChange={(_, newMode) => {
          if (newMode) onViewModeChange(newMode);
        }}
        size="small"
        sx={{ bgcolor: 'background.paper' }}
      >
        <ToggleButton value="list">
          <ViewList />
        </ToggleButton>
        <ToggleButton value="grid">
          <ViewModule />
        </ToggleButton>
      </ToggleButtonGroup>

    </Stack>
  );
}
