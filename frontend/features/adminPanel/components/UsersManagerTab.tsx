'use client';

import { useState, useMemo } from 'react';
import {
  Box,
  Avatar,
  Typography,
  Stack,
  Chip,
  IconButton,
  LinearProgress,
  Menu,
  MenuItem,
  Paper,
} from '@mui/material';
import { DataGrid, GridColDef, GridPaginationModel, GridRenderCellParams } from '@mui/x-data-grid';
import { ptBR } from '@mui/x-data-grid/locales';
import { MoreHoriz, VerifiedUser, Block } from '@mui/icons-material';
import { usersApi } from '@/common/api-client';
import { useQuery } from '@tanstack/react-query';
import { useDebounce } from '@/hooks/use-debounce';
import { UserResponseDto, UserResponseDtoUserRoleEnum } from '@/lib/generated-api';
import { Searcher } from '@/components/ui/searcher';
import ManagerCard from '@/components/ui/managerCard';
import { avatarLetters } from '@/common/utils';
import ConfirmDialog from '@/components/ui/confirmDialog';
import { useUserMutations } from '../hooks/use-user-mutations';
import { ChangeRoleModal } from './ChangeRoleModal';

function CustomLoadingOverlay() {
  return <LinearProgress />;
}

const useUsersList = (page: number, limit: number, search: string) => {
  return useQuery({
    queryKey: ['admin', 'users', { page, limit, search }],
    queryFn: async () => {
      const response = await usersApi.usersControllerFindAllUsers({
        page,
        limit,
        search: search || undefined,
      });

      const responseData = response.data.data;

      if (Array.isArray(responseData)) {
        return { data: responseData, total: responseData.length };
      }

      return responseData;
    },
  });
};

const roleColorMap: Record<
  string,
  'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'
> = {
  [UserResponseDtoUserRoleEnum.Admin]: 'error',
  [UserResponseDtoUserRoleEnum.Professor]: 'primary',
  [UserResponseDtoUserRoleEnum.Student]: 'success',
};

export function UsersManagerTab() {
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 10,
  });
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedUser, setSelectedUser] = useState<UserResponseDto | null>(null);

  const [isChangeRoleOpen, setIsChangeRoleOpen] = useState(false);
  const [isToggleStatusOpen, setIsToggleStatusOpen] = useState(false);

  const { data, isLoading } = useUsersList(
    paginationModel.page + 1,
    paginationModel.pageSize,
    debouncedSearch,
  );

  const { toggleStatus, isToggling, changeRole, isChangingRole } = useUserMutations();

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, user: UserResponseDto) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
    setSelectedUser(user);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const openChangeRole = () => {
    handleMenuClose();
    setIsChangeRoleOpen(true);
  };

  const openToggleStatus = () => {
    handleMenuClose();
    setIsToggleStatusOpen(true);
  };

  const closeModals = () => {
    setIsChangeRoleOpen(false);
    setIsToggleStatusOpen(false);
    setAnchorEl(null);
    setTimeout(() => setSelectedUser(null), 200);
  };

  const columns = useMemo<GridColDef<UserResponseDto>[]>(
    () => [
      {
        field: 'name',
        headerName: 'Usuário',
        flex: 2,
        minWidth: 280,
        renderCell: (params: GridRenderCellParams<UserResponseDto>) => (
          <Stack direction="row" alignItems="center" spacing={2} sx={{ height: '100%', py: 1 }}>
            <Avatar sx={{ width: 40, height: 40, fontSize: 16, bgcolor: 'primary.main' }}>
              {avatarLetters(params.value)}
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="body2" fontWeight={600} noWrap>
                {params.value}
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap display="block">
                {params.row.email}
              </Typography>
            </Box>
          </Stack>
        ),
      },
      {
        field: 'registration',
        headerName: 'Matrícula',
        width: 120,
        headerAlign: 'left',
        align: 'left',
        valueFormatter: (value) => value || '—',
      },
      {
        field: 'userRole',
        headerName: 'Papel',
        width: 140,
        renderCell: (params: GridRenderCellParams<UserResponseDto>) => (
          <Box display="flex" alignItems="center" height="100%">
            <Chip
              label={params.value}
              color={roleColorMap[params.value as string] || 'default'}
              size="small"
              variant="outlined"
              sx={{ fontWeight: 600 }}
            />
          </Box>
        ),
      },
      {
        field: 'isActive',
        headerName: 'Status',
        width: 120,
        renderCell: (params: GridRenderCellParams<UserResponseDto>) => (
          <Box display="flex" alignItems="center" height="100%">
            <Chip
              icon={
                params.value ? (
                  <VerifiedUser sx={{ fontSize: 14 }} />
                ) : (
                  <Block sx={{ fontSize: 14 }} />
                )
              }
              label={params.value ? 'Ativo' : 'Inativo'}
              color={params.value ? 'success' : 'default'}
              size="small"
              variant={params.value ? 'filled' : 'outlined'}
            />
          </Box>
        ),
      },
      {
        field: 'createdAt',
        headerName: 'Data de Cadastro',
        width: 150,
        valueFormatter: (value) => new Date(value).toLocaleDateString('pt-BR'),
      },
      {
        field: 'actions',
        headerName: 'Ações',
        width: 80,
        sortable: false,
        align: 'center',
        headerAlign: 'center',
        renderCell: (params: GridRenderCellParams<UserResponseDto>) => (
          <IconButton size="small" onClick={(e) => handleMenuOpen(e, params.row)}>
            <MoreHoriz />
          </IconButton>
        ),
      },
    ],
    [],
  );

  return (
    <ManagerCard
      title="Gestão de Usuários"
      subtitle="Gerencie alunos, professores e administradores"
      buttonText="Novo Usuário"
      onButtonClick={() => console.log('Criar usuário')}
      isAdd={false}
    >
      <Stack spacing={2}>
        <Box mb={1}>
          <Searcher
            value={searchTerm}
            onChange={(val) => {
              setSearchTerm(val);
              setPaginationModel((prev) => ({ ...prev, page: 0 }));
            }}
            placeholder="Buscar por nome ou email..."
          />
        </Box>

        <Paper
          sx={{
            height: 600,
            width: '100%',
            border: '1px solid #e0e0e0',
            borderRadius: 2,
            overflowX: 'auto',
          }}
        >
          <DataGrid
            rows={data?.data || []}
            rowCount={data?.total || 0}
            columns={columns}
            loading={isLoading}
            getRowHeight={() => 'auto'}
            getEstimatedRowHeight={() => 72}
            paginationMode="server"
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            pageSizeOptions={[10, 25, 50]}
            disableRowSelectionOnClick
            slots={{ loadingOverlay: CustomLoadingOverlay }}
            localeText={ptBR.components.MuiDataGrid.defaultProps.localeText}
            sx={{
              border: 'none',
              '& .MuiDataGrid-columnHeaders': {
                backgroundColor: '#f5f5f5',
                borderBottom: '1px solid #e0e0e0',
              },
              '& .MuiDataGrid-cell': {
                borderBottom: '1px solid #f0f0f0',
                display: 'flex',
                alignItems: 'center',
              },
              '& .MuiDataGrid-row': {
                minHeight: '60px !important',
              },
            }}
          />
        </Paper>

        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
          <MenuItem onClick={openChangeRole}>Alterar Papel</MenuItem>

          <MenuItem
            onClick={openToggleStatus}
            sx={{ color: selectedUser?.isActive ? 'error.main' : 'success.main' }}
          >
            {selectedUser?.isActive ? 'Desativar Usuário' : 'Ativar Usuário'}
          </MenuItem>
        </Menu>

        <ChangeRoleModal
          open={isChangeRoleOpen}
          onClose={closeModals}
          user={selectedUser}
          isLoading={isChangingRole}
          onConfirm={(newRole) => {
            if (selectedUser) {
              changeRole({ id: selectedUser.id, role: newRole }, { onSuccess: closeModals });
            }
          }}
        />

        <ConfirmDialog
          open={isToggleStatusOpen}
          onClose={closeModals}
          title={selectedUser?.isActive ? 'Desativar Usuário?' : 'Ativar Usuário?'}
          description={
            selectedUser?.isActive
              ? `O usuário ${selectedUser.name} perderá acesso ao sistema.`
              : `O usuário ${selectedUser?.name} poderá acessar o sistema novamente.`
          }
          confirmText={selectedUser?.isActive ? 'Desativar' : 'Ativar'}
          variant={selectedUser?.isActive ? 'danger' : 'primary'}
          isLoading={isToggling}
          onConfirm={() => {
            if (selectedUser) {
              toggleStatus(
                { id: selectedUser.id, isActive: !selectedUser.isActive },
                { onSuccess: closeModals },
              );
            }
          }}
        />
      </Stack>
    </ManagerCard>
  );
}
