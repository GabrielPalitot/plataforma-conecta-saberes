import { SxProps, Typography } from '@mui/material';

export default function CustomTitle(props: { title: string; sx?: SxProps }) {
  return (
    <Typography
      variant="h6"
      component="div"
      sx={{
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        ...props.sx,
      }}
    >
      {props.title}
    </Typography>
  );
}
