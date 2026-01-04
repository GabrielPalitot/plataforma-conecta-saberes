import { Badge, Box, Typography } from '@mui/material';
import Image from 'next/image';

export interface HeaderLogoProps {
  badgeContent?: string;
  headerTitle: string;
}

export default function HeaderLogo({ badgeContent, headerTitle }: HeaderLogoProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        flexGrow: 1,
        gap: { xs: 1.5, sm: 3 },
        minWidth: 0,
        flexShrink: 1,
      }}
    >
      <Image src="/ufc-logo.svg" alt="Logo UFC Conecta Saberes" width={56} height={56} />
      <Typography
        variant="h5"
        component="div"
        color="text.primary"
        fontWeight={500}
        sx={{
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          maxWidth: { xs: '60vw', sm: 'unset' },
          fontSize: { xs: '1.25rem', sm: '1.5rem' },
        }}
      >
        {headerTitle}
      </Typography>
      {badgeContent && (
        <Box marginLeft={{ xs: 0, sm: 4 }} sx={{ display: { xs: 'none', sm: 'block' } }}>
          <Badge badgeContent={badgeContent} color="primary" />
        </Box>
      )}
    </Box>
  );
}
