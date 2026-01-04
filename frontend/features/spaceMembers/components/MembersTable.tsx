'use client';

import { useState, useMemo } from 'react';
import {
  Box,
  Paper,
  Typography,
  Avatar,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material';
import { DataGrid, GridColDef, GridRenderCellParams, GridPaginationModel } from '@mui/x-data-grid';
import { ptBR } from '@mui/x-data-grid/locales';
import { MoreHoriz } from '@mui/icons-material';
import { Searcher } from '@/components/ui/searcher';
import ConfirmDialog from '@/components/ui/confirmDialog';
import { useSpaceMembers } from '../use-space-members';
import { avatarLetters } from '@/common/utils';
import { spaceRolesMap } from '@/common/constants';
import {
  SpaceMemberResponseDto,
  SpaceMemberResponseDtoSpaceRoleEnum,
  UpdateMemberInSpaceDtoNewRoleEnum,
  CollaborationSpaceResponseDtoCurrentUserRoleEnum, // Enum do papel do usuário logado
} from '@/lib/generated-api';
import { useDebounce } from '@/hooks/use-debounce';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { spaceMembersApi } from '@/common/api-client';
import toast from 'react-hot-toast';
import { useSpaceDetails } from '@/features/spaces/hooks/use-spaces-query'; // Importe o hook de detalhes

interface MembersTableProps {
  spaceId: string;
}

function CustomLoadingOverlay() {
  return <LinearProgress />;
}

export function MembersTable({ spaceId }: MembersTableProps) {
  const queryClient = useQueryClient();

  const { space } = useSpaceDetails(spaceId);
  const currentUserRole = space?.currentUserRole;

  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 10,
  });
  const [inputValue, setInputValue] = useState('');
  const debouncedSearch = useDebounce(inputValue, 500);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedMembershipId, setSelectedMembershipId] = useState<string | null>(null);

  const [isRemoveDialogOpen, setIsRemoveDialogOpen] = useState(false);
  const [isEditRoleDialogOpen, setIsEditRoleDialogOpen] = useState(false);
  const [roleToUpdate, setRoleToUpdate] = useState<UpdateMemberInSpaceDtoNewRoleEnum>(
    UpdateMemberInSpaceDtoNewRoleEnum.Participant,
  );

  const { data, isLoading, isError, isFetching } = useSpaceMembers({
    spaceId,
    page: paginationModel.page + 1,
    limit: paginationModel.pageSize,
    search: debouncedSearch,
  });

  const getSelectedMember = () => {
    return data?.data.find((m) => m.id === selectedMembershipId);
  };

  const removeMutation = useMutation({
    mutationFn: async () => {
      const member = getSelectedMember();
      if (!member) throw new Error('Membro não encontrado');

      await spaceMembersApi.spaceMemberControllerRemoveMemberFromSpace({
        spaceId,
        userId: member.userId,
      });
    },
    onSuccess: () => {
      toast.success('Membro removido com sucesso!');
      queryClient.invalidateQueries({ queryKey: ['spaceMembers', spaceId] });
      handleCloseDialogs();
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.data?.message || 'Erro ao remover membro.');
    },
  });

  const updateRoleMutation = useMutation({
    mutationFn: async () => {
      const member = getSelectedMember();
      if (!member) throw new Error('Membro não encontrado');

      await spaceMembersApi.spaceMemberControllerUpdateMemberInSpace({
        spaceId,
        userId: member.userId,
        updateMemberInSpaceDto: {
          newRole: roleToUpdate,
        },
      });
    },
    onSuccess: () => {
      toast.success('Papel atualizado com sucesso!');
      queryClient.invalidateQueries({ queryKey: ['spaceMembers', spaceId] });
      handleCloseDialogs();
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.data?.message || 'Erro ao atualizar papel.');
    },
  });

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, id: string) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
    setSelectedMembershipId(id);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleOpenRemoveDialog = () => {
    handleMenuClose();
    setIsRemoveDialogOpen(true);
  };

  const handleOpenEditRoleDialog = () => {
    const member = getSelectedMember();
    if (member) {
      const currentRole = member.spaceRole as unknown as UpdateMemberInSpaceDtoNewRoleEnum;
      if (
        currentRole === UpdateMemberInSpaceDtoNewRoleEnum.Moderator ||
        currentRole === UpdateMemberInSpaceDtoNewRoleEnum.Participant
      ) {
        setRoleToUpdate(currentRole);
      } else {
        setRoleToUpdate(UpdateMemberInSpaceDtoNewRoleEnum.Participant);
      }
    }
    handleMenuClose();
    setIsEditRoleDialogOpen(true);
  };

  const handleCloseDialogs = () => {
    setIsRemoveDialogOpen(false);
    setIsEditRoleDialogOpen(false);
    setSelectedMembershipId(null);
    setAnchorEl(null);
  };

  const columns = useMemo<GridColDef<SpaceMemberResponseDto>[]>(() => {
    const baseCols: GridColDef<SpaceMemberResponseDto>[] = [
      {
        field: 'name',
        headerName: 'Nome',
        flex: 1,
        minWidth: 200,
        valueGetter: (value, row) => row.user?.name,
        renderCell: (params: GridRenderCellParams<SpaceMemberResponseDto>) => {
          const user = params.row.user;
          return (
            <Stack direction="row" alignItems="center" spacing={2} height="100%">
              <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32, fontSize: 14 }}>
                {avatarLetters(user?.name || '')}
              </Avatar>
              <Typography variant="body2" fontWeight={500}>
                {user?.name}
              </Typography>
            </Stack>
          );
        },
      },
      {
        field: 'email',
        headerName: 'Email',
        flex: 1,
        minWidth: 200,
        valueGetter: (value, row) => row.user?.email,
      },
      {
        field: 'spaceRole',
        headerName: 'Papel',
        width: 150,
        renderCell: (params: GridRenderCellParams<SpaceMemberResponseDto>) => {
          const role = params.value as SpaceMemberResponseDtoSpaceRoleEnum;
          const roleInfo = spaceRolesMap[role];
          const color =
            role === SpaceMemberResponseDtoSpaceRoleEnum.Owner ||
            role === SpaceMemberResponseDtoSpaceRoleEnum.Moderator
              ? 'primary'
              : 'default';

          return (
            <Box display="flex" alignItems="center" height="100%">
              <Chip label={roleInfo?.label || role} color={color} size="small" variant="outlined" />
            </Box>
          );
        },
      },
      {
        field: 'createdAt',
        headerName: 'Data de Adesão',
        width: 150,
        valueFormatter: (value) => new Date(value).toLocaleDateString('pt-BR'),
      },
    ];

    const canManageMembers =
      currentUserRole === CollaborationSpaceResponseDtoCurrentUserRoleEnum.Owner ||
      currentUserRole === CollaborationSpaceResponseDtoCurrentUserRoleEnum.Moderator;

    if (canManageMembers) {
      baseCols.push({
        field: 'actions',
        headerName: 'Ações',
        width: 80,
        sortable: false,
        align: 'center',
        headerAlign: 'center',
        renderCell: (params: GridRenderCellParams<SpaceMemberResponseDto>) => {
          if (params.row.spaceRole === SpaceMemberResponseDtoSpaceRoleEnum.Owner) {
            return null;
          }

          if (currentUserRole === 'MODERATOR' && params.row.spaceRole === 'MODERATOR') return null;

          return (
            <IconButton size="small" onClick={(e) => handleMenuOpen(e, params.row.id)}>
              <MoreHoriz />
            </IconButton>
          );
        },
      });
    }

    return baseCols;
  }, [currentUserRole]);

  if (isError) {
    return <Typography color="error">Erro ao carregar membros.</Typography>;
  }

  return (
    <Stack spacing={2}>
      <Box sx={{ backgroundColor: 'background.paper', p: 2, borderRadius: 2, border: '1px solid #e0e0e0' }}>
        <Searcher
          value={inputValue}
          onChange={(val) => {
            setInputValue(val);
            setPaginationModel((prev) => ({ ...prev, page: 0 }));
          }}
          placeholder="Buscar por nome ou email..."
        />
      </Box>

      <Paper sx={{ height: 500, width: '100%', border: '1px solid #e0e0e0', borderRadius: 2 }}>
        <DataGrid
          rows={data?.data || []}
          rowCount={data?.total || 0}
          columns={columns}
          paginationMode="server"
          paginationModel={paginationModel}
          onPaginationModelChange={setPaginationModel}
          pageSizeOptions={[5, 10, 25]}
          loading={isLoading || isFetching}
          checkboxSelection={
            currentUserRole === CollaborationSpaceResponseDtoCurrentUserRoleEnum.Owner ||
            currentUserRole === CollaborationSpaceResponseDtoCurrentUserRoleEnum.Moderator
          }
          slots={{
            loadingOverlay: CustomLoadingOverlay,
            noRowsOverlay: () => (
              <Stack height="100%" alignItems="center" justifyContent="center">
                <Typography color="text.secondary">Nenhum membro encontrado</Typography>
              </Stack>
            ),
          }}
          localeText={ptBR.components.MuiDataGrid.defaultProps.localeText}
          disableRowSelectionOnClick
          sx={{
            border: 'none',
            '& .MuiDataGrid-columnHeaders': { backgroundColor: '#f5f5f5' },
            '& .MuiDataGrid-cell': { borderBottom: '1px solid #f0f0f0' },
          }}
        />
      </Paper>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuItem onClick={handleOpenEditRoleDialog}>Editar Papel</MenuItem>
        <MenuItem onClick={handleOpenRemoveDialog} sx={{ color: 'error.main' }}>
          Remover Membro
        </MenuItem>
      </Menu>

      <ConfirmDialog
        open={isRemoveDialogOpen}
        onClose={handleCloseDialogs}
        onConfirm={() => removeMutation.mutate()}
        title="Remover Membro?"
        description={`Tem certeza que deseja remover ${getSelectedMember()?.user?.name || 'este membro'} do espaço?`}
        confirmText="Remover"
        variant="danger"
        isLoading={removeMutation.isPending}
      />

      <Dialog open={isEditRoleDialogOpen} onClose={handleCloseDialogs} fullWidth maxWidth="xs">
        <DialogTitle>Editar Papel do Membro</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Stack spacing={2} mt={1}>
            <Typography variant="body2">
              Alterar papel de <strong>{getSelectedMember()?.user?.name}</strong>
            </Typography>
            <FormControl fullWidth>
              <InputLabel id="role-select-label">Papel</InputLabel>
              <Select
                labelId="role-select-label"
                value={roleToUpdate}
                label="Papel"
                onChange={(e) =>
                  setRoleToUpdate(e.target.value as UpdateMemberInSpaceDtoNewRoleEnum)
                }
              >
                <MenuItem value={UpdateMemberInSpaceDtoNewRoleEnum.Participant}>Membro</MenuItem>
                <MenuItem value={UpdateMemberInSpaceDtoNewRoleEnum.Moderator}>Moderador</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialogs} color="inherit">
            Cancelar
          </Button>
          <Button
            onClick={() => updateRoleMutation.mutate()}
            variant="contained"
            disabled={updateRoleMutation.isPending}
          >
            {updateRoleMutation.isPending ? 'Salvando...' : 'Salvar'}
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
