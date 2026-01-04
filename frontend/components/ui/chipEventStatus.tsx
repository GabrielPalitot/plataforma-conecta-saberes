import { Chip } from '@mui/material';
import type { ChipProps } from '@mui/material';

export default function ChipEventStatus({
  label,
  color,
}: {
  label?: string;
  color?: ChipProps['color'];
}) {
  return <Chip label={label || 'Sem Interação'} color={color || 'default'} size="small" />;
}
