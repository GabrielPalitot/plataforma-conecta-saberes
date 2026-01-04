import { eventTypesMap, statusMap } from '@/common/constants';
import CustomCard from '@/components/ui/customCard';
import CustomSubTitle from '@/components/ui/customSubtitle';
import CustomTitle from '@/components/ui/customTitle';
import { EventResponseDtoEventTypeEnum } from '@/lib/generated-api';
import { CardContent, Stack, Typography } from '@mui/material';

interface GeneralInformationProps {
  eventType?: EventResponseDtoEventTypeEnum;
  participationStatus?: string;
}

export default function GeneralInformation({
  eventType,
  participationStatus,
}: GeneralInformationProps) {
  const eventTypeLabel = eventType ? eventTypesMap[eventType] : { label: 'N/A' };
  const participationStatusLabel = participationStatus
    ? statusMap[participationStatus as keyof typeof statusMap]
    : { label: 'N/A' };

  return (
    <CustomCard>
      <CardContent>
        <Stack spacing={2} mb={2}>
          <CustomTitle title="Informações Gerais" />
          <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
            <CustomSubTitle subtitle="Tipo de Evento" />
            <Typography>{eventTypeLabel.label || 'N/A'}</Typography>
          </Stack>
          <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
            <CustomSubTitle subtitle="Status de Participação" />
            <Typography>{participationStatusLabel.label || 'N/A'}</Typography>
          </Stack>
        </Stack>
      </CardContent>
    </CustomCard>
  );
}
