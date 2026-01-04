'use client';

import { CardContent, Typography, Button, Stack, Box } from '@mui/material';
import Link from 'next/link';
import { paths } from '@/common/paths';
import { AddCircle } from '@mui/icons-material';
import PeopleIcon from '@mui/icons-material/People';
import CollaborationCard from '@/components/ui/collaborationCard';
import CustomCard from '@/components/ui/customCard';
import { useAuth } from '@/hooks/use-auth';
import { CardCollaborationSpaceResponseDto } from '@/lib/generated-api';
import { hasPermToCreateSpaces } from '@/common/perms';

export interface ActiveSpaceProps {
  spaces: CardCollaborationSpaceResponseDto[];
}

export function ActiveSpacesList(props: ActiveSpaceProps) {
  const { user, isLoading: isAuthLoading } = useAuth();
  const permToCreate = !isAuthLoading && user && hasPermToCreateSpaces(user);

  return (
    <CustomCard>
      <CardContent>
        <Stack direction="row" alignItems="center" mb={2} gap={1.5}>
          <PeopleIcon />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }} fontWeight={600}>
            Meus Espaços de Colaboração
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Button variant="text" size="small" href={paths.spaces.mine} LinkComponent={Link}>
            Ver Todos
          </Button>
          {permToCreate && (
            <Button
              variant="contained"
              size="small"
              startIcon={<AddCircle />}
              href={paths.spaces.create}
              LinkComponent={Link}
              sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
            >
              Novo Espaço
            </Button>
          )}
        </Stack>
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary">
            Gerencie seus espaços de colaboração e interaja com alunos.
          </Typography>

          {props.spaces && props.spaces.length === 0 && (
            <Typography color="text.secondary">Nenhum espaço ativo encontrado.</Typography>
          )}

          {props.spaces && props.spaces.length > 0 && (
            <>
              {props.spaces.map((space: CardCollaborationSpaceResponseDto) => (
                <CollaborationCard
                  key={space.id}
                  id={space.id}
                  title={space.spaceName}
                  discipline={space.disciplineName}
                  course={space.courseName}
                  members={space.membersCount}
                  nextEvent={space.upComingEvent}
                />
              ))}
            </>
          )}
        </Stack>
      </CardContent>
    </CustomCard>
  );
}
