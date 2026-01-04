import { Typography } from '@mui/material';

export default function CustomSubTitle(props: { subtitle: string }) {
  return (
    <Typography
      variant="body2"
      component="div"
      sx={{
        color: 'text.secondary',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      }}
    >
      {props.subtitle}
    </Typography>
  );
}
