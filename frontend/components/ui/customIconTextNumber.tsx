import { Box, Stack, Typography } from '@mui/material';
import CustomCard from './customCard';

export interface CustomIconTextNumberProps {
  icon?: React.ReactNode;
  number: number | string;
  header: string;
}

export function CustomIconTextNumber(props: CustomIconTextNumberProps) {
  return (
    <CustomCard sx={{ padding: 2 }}>
      <Box mb={2}>{props.header}</Box>
      <Stack direction="row" alignItems="center" gap={2}>
        <Typography variant="h4" component="div" sx={{ flexGrow: 1 }} fontWeight={600}>
          {props.number}
        </Typography>
        {props.icon && <Box>{props.icon}</Box>}
      </Stack>
    </CustomCard>
  );
}
