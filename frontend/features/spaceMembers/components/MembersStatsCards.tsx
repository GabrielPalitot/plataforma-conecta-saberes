'use client';

import { Grid, Skeleton } from '@mui/material';
import { Group, SupervisorAccount, Person } from '@mui/icons-material';
import { CustomIconTextNumber } from '@/components/ui/customIconTextNumber';
import { useSpaceMemberStats } from '../use-space-members';

interface MembersStatsCardsProps {
  spaceId: string;
}

export function MembersStatsCards({ spaceId }: MembersStatsCardsProps) {
  const { data: stats, isLoading } = useSpaceMemberStats(spaceId);

  if (isLoading) {
    return (
      <Grid container spacing={2} mb={4}>
        {[1, 2, 3].map((item) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item}>
            <Skeleton variant="rectangular" height={100} sx={{ borderRadius: 2 }} />
          </Grid>
        ))}
      </Grid>
    );
  }

  const cards = [
    {
      id: 1,
      header: 'Total',
      number: stats?.totalMembers || 0,
      icon: <Group sx={{ width: 48, height: 48, color: 'primary.main' }} />,
    },
    {
      id: 2,
      header: 'Monitores',
      number: stats?.moderatorsCount || 0,
      icon: <SupervisorAccount sx={{ width: 48, height: 48, color: 'success.main' }} />,
    },
    {
      id: 3,
      header: 'Alunos',
      number: stats?.participantsCount || 0,
      icon: <Person sx={{ width: 48, height: 48, color: 'secondary.main' }} />,
    },
  ];

  return (
    <Grid container spacing={2} mb={4}>
      {cards.map((stat) => (
        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={stat.id}>
          <CustomIconTextNumber icon={stat.icon} number={stat.number} header={stat.header} />
        </Grid>
      ))}
    </Grid>
  );
}
