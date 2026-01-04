import { getDaysUntilEvent } from '@/common/transform-date';
import CustomCard from '@/components/ui/customCard';
import CustomTitle from '@/components/ui/customTitle';
import { CardContent, Stack } from '@mui/material';

export default function DaysUntilEvent({ startDate }: { startDate: string }) {
  const { hasPassed, days } = getDaysUntilEvent(startDate);
  const text = hasPassed ? 'já ocorreu há' : `vai ocorrer em`;
  return (
    <CustomCard
      sx={{
        background: 'linear-gradient(to bottom right, #eff6ff, #dbeafe)',
      }}
    >
      <CardContent>
        <Stack spacing={1.5}>
          <CustomTitle title={`O Evento ${text}`} />
          <CustomTitle title={`${days} ${days === 1 ? 'dia' : 'dias'}`} sx={{ fontSize: 32 }} />
        </Stack>
      </CardContent>
    </CustomCard>
  );
}
