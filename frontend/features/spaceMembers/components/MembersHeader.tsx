'use client';

import { AppBar, Toolbar, Stack, Typography, Button, IconButton } from '@mui/material';
import { Add } from '@mui/icons-material';
import BackButton from '@/components/ui/backButton';
import { useState } from 'react';
import { useSpaceRole } from '@/features/spaces/hooks/use-space-role';
import { useAuth } from '@/hooks/use-auth';
import { SpaceRoleResponseDtoRoleEnum } from '@/lib/generated-api';
import { InviteMemberModal } from '@/features/spaces/components/InviteMemberModal';

interface MembersHeaderProps {
  spaceId: string;
}

export function MembersHeader({ spaceId }: MembersHeaderProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: currentSpaceRole } = useSpaceRole(spaceId);
  const { user } = useAuth();

  const canAddMembers =
    currentSpaceRole === SpaceRoleResponseDtoRoleEnum.Owner ||
    currentSpaceRole === SpaceRoleResponseDtoRoleEnum.Moderator ||
    user?.userRole === 'ADMIN';
  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          zIndex: (theme) => theme.zIndex.appBar,
          bgcolor: 'background.paper',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          top: 0,
        }}
      >
        <Toolbar sx={{ px: { xs: 1, sm: 2 }, py: 1 }}>
          <Stack direction="row" alignItems="center" spacing={2} width="100%">
            <BackButton useHistory />

            <Stack sx={{ flexGrow: 1, minWidth: 0 }}>
              <Typography
                variant="h5"
                component="h1"
                fontWeight="bold"
                color="text.primary"
                sx={{ fontSize: { xs: '1.1rem', sm: '1.5rem' } }}
              >
                Gerenciar Membros
              </Typography>
              <Typography variant="body2" color="text.secondary" noWrap>
                Adicione, edite ou remova membros do espaço de colaboração
              </Typography>
            </Stack>

            {canAddMembers && (
              <>
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 600,
                    display: { xs: 'none', sm: 'flex' },
                  }}
                  onClick={() => setIsModalOpen(true)}
                >
                  Adicionar Membro
                </Button>
                <IconButton
                  sx={{
                    display: { xs: 'flex', sm: 'none' },
                    bgcolor: 'primary.main',
                    color: 'background.paper',
                    '&:hover': {
                      bgcolor: 'primary.dark',
                    },
                  }}
                  onClick={() => setIsModalOpen(true)}
                >
                  <Add />
                </IconButton>
              </>
            )}
          </Stack>
        </Toolbar>
      </AppBar>

      <InviteMemberModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        spaceId={spaceId}
      />
    </>
  );
}
