'use client';

import CustomCard from '@/components/ui/customCard';
import { Card, CardContent, Typography, Grid as Grid } from '@mui/material';

interface SummaryCardProps {
  spaces?: number;
  students?: number;
  eventsThisWeek?: number;
}

export function SummaryCard({ spaces = 0, students = 0, eventsThisWeek = 0 }: SummaryCardProps) {
  return (
    <CustomCard>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Resumo
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography variant="body2" color="text.secondary">
              Espaços Ativos
            </Typography>
            <Typography variant="h6">{spaces}</Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography variant="body2" color="text.secondary">
              Total de Alunos
            </Typography>
            <Typography variant="h6">{students}</Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography variant="body2" color="text.secondary">
              Eventos esta Semana
            </Typography>
            <Typography variant="h6">{eventsThisWeek}</Typography>
          </Grid>
        </Grid>
      </CardContent>
    </CustomCard>
  );
}
