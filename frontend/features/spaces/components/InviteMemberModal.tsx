'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Button,
  CircularProgress,
  Typography,
  Autocomplete,
  Avatar,
  Box,
} from '@mui/material';
import { toast } from 'react-hot-toast';
import { spaceMembersApi } from '@/common/api-client';
import { useForm, Controller } from 'react-hook-form'; // Importe Controller
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useUsersSearch } from '@/features/users/hooks/use-users-search'; // Importe o hook criado
import { avatarLetters } from '@/common/utils';
import { userRolesMap } from '@/common/constants';

const inviteSchema = z.object({
  userId: z.uuid('Por favor, selecione um usuário válido.'),
});
type InviteFormValues = z.infer<typeof inviteSchema>;

interface InviteMemberModalProps {
  open: boolean;
  onClose: () => void;
  spaceId: string;
}

export function InviteMemberModal({ open, onClose, spaceId }: InviteMemberModalProps) {
  const queryClient = useQueryClient();

  const { users, isLoading: isLoadingUsers, inputValue, setInputValue } = useUsersSearch(spaceId, open);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<InviteFormValues>({
    resolver: zodResolver(inviteSchema),
    defaultValues: { userId: '' },
  });

  const mutation = useMutation({
    mutationFn: (data: InviteFormValues) =>
      spaceMembersApi.spaceMemberControllerAddMemberToSpace({
        spaceId: spaceId,
        addMemberDto: { userId: data.userId },
      }),
    onSuccess: () => {
      toast.success('Membro convidado com sucesso!');
      queryClient.invalidateQueries({ queryKey: ['spaceDetails', spaceId] });
      queryClient.invalidateQueries({ queryKey: ['spaceMembers', spaceId] });
      queryClient.invalidateQueries({ queryKey: ['users', 'search'] });
      handleClose();
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.data?.message || 'Erro ao convidar membro.');
    },
  });

  const handleClose = () => {
    reset();
    setInputValue('');
    onClose();
  };

  const onSubmit = (data: InviteFormValues) => mutation.mutate(data);

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>Convidar Membro</DialogTitle>
        <DialogContent sx={{ overflowY: 'visible' }}>
          {' '}
          <Stack spacing={2} sx={{ mt: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Busque pelo nome ou email do usuário que deseja adicionar ao espaço.
            </Typography>

            <Controller
              name="userId"
              control={control}
              render={({ field: { onChange } }) => (
                <Autocomplete
                  options={users}
                  loading={isLoadingUsers}
                  getOptionLabel={(option) => option.name}
                  isOptionEqualToValue={(option, val) => option.id === val.id}
                  inputValue={inputValue}
                  onInputChange={(_, newInputValue) => setInputValue(newInputValue)}
                  onChange={(_, selectedUser) => {
                    onChange(selectedUser ? selectedUser.id : '');
                  }}
                  renderOption={(props, option) => {
                    const { key, ...optionProps } = props;
                    return (
                      <Box component="li" key={option.id} {...optionProps}>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                          <Avatar
                            sx={{ width: 28, height: 28, fontSize: 12, bgcolor: 'primary.light' }}
                          >
                            {avatarLetters(option.name)}
                          </Avatar>
                          <Box>
                            <Typography variant="body2" fontWeight={500}>
                              {option.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {option.email} • {userRolesMap[option.userRole].label}
                            </Typography>
                          </Box>
                        </Stack>
                      </Box>
                    );
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Buscar Usuário"
                      placeholder="Digite o nome..."
                      error={!!errors.userId}
                      helperText={errors.userId?.message}
                      InputProps={{
                        ...params.InputProps,
                        endAdornment: (
                          <>
                            {isLoadingUsers ? <CircularProgress color="inherit" size={20} /> : null}
                            {params.InputProps.endAdornment}
                          </>
                        ),
                      }}
                    />
                  )}
                />
              )}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={handleClose} color="inherit">
            Cancelar
          </Button>
          <Button type="submit" variant="contained" disabled={mutation.isPending}>
            {mutation.isPending ? <CircularProgress size={24} color="inherit" /> : 'Convidar'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
