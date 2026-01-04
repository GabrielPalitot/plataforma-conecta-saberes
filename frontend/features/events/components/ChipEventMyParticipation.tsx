import { statusMap } from '@/common/constants';
import { EventResponseDtoMyParticipationStatusEnum } from '@/lib/generated-api';
import { Chip, ChipProps } from '@mui/material';

export default function ChipEventMyParticipation(props: { myParticipationStatus?: string }) {
  const statusInfo = props.myParticipationStatus
    ? statusMap[props.myParticipationStatus as EventResponseDtoMyParticipationStatusEnum]
    : null;

  return (
    statusInfo && (
      <Chip
        label={statusInfo.label}
        color={statusInfo.color as ChipProps['color']}
        size="small"
        sx={{ fontWeight: 500 }}
      />
    )
  );
}
