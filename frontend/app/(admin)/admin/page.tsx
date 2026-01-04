'use client';
import { CustomIconTextNumber } from '@/components/ui/customIconTextNumber';
import SchoolIcon from '@mui/icons-material/School';
import { Book, Person, Group } from '@mui/icons-material';
import { Box, CircularProgress, Grid, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { TabPanel } from '@/components/layout/TabPanel';
import { CoursesManagerTab } from '@/features/adminPanel/components/CoursesManagerTab';
import { useAdminDashboardSummary } from '@/features/adminPanel/hooks/use-admin-dashboard';
import { DisciplinesManagerTab } from '@/features/adminPanel/components/DisciplinesManagerTab';
import TabsPanel from '@/components/ui/tabsPanel';
import { UsersManagerTab } from '@/features/adminPanel/components/UsersManagerTab';
export default function AdminPage() {
  const [value, setValue] = useState(0);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  const { data: summary, isLoading, isError } = useAdminDashboardSummary();
  const stats = summary
    ? [
        {
          id: 1,
          header: 'Total de Cursos',
          number: summary.totalCourses,
          icon: <SchoolIcon sx={{ width: 48, height: 48, color: 'primary.main' }} />,
        },
        {
          id: 2,
          header: 'Disciplinas',
          number: summary.totalDisciplines,
          icon: <Book sx={{ width: 48, height: 48, color: 'primary.main' }} />,
        },
        {
          id: 3,
          header: 'Usuários',
          number: summary.totalUsers,
          icon: <Person sx={{ width: 48, height: 48, color: 'primary.main' }} />,
        },
        {
          id: 4,
          header: 'Espaços Ativos',
          number: summary.totalActiveCollaborationSpaces,
          icon: <Group sx={{ width: 48, height: 48, color: 'primary.main' }} />,
        },
      ]
    : [];

  return (
    <Box sx={{ padding: 4 }}>
      <Stack spacing={4}>
        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <CircularProgress />
          </Box>
        ) : isError ? (
          <Typography color="error">Erro ao carregar as estatísticas.</Typography>
        ) : (
          <Grid container spacing={1}>
            {stats.map((stat) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={stat.id}>
                <CustomIconTextNumber icon={stat.icon} number={stat.number} header={stat.header} />
              </Grid>
            ))}
          </Grid>
        )}

        <TabsPanel
          value={value}
          handleChange={handleChange}
          tabs={[
            { label: 'Cursos', id: 'courses' },
            { label: 'Disciplinas', id: 'disciplines' },
            { label: 'Usuários', id: 'users' },
          ]}
        />
        <TabPanel value={value} index={0}>
          <CoursesManagerTab />
        </TabPanel>
        <TabPanel value={value} index={1}>
          <DisciplinesManagerTab />
        </TabPanel>
        <TabPanel value={value} index={2}>
          <UsersManagerTab />
        </TabPanel>
      </Stack>
    </Box>
  );
}
