'use client';

import { CardContent, Typography, Stack, CardActionArea } from '@mui/material';
import Link from 'next/link';
import { paths } from '@/common/paths';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import CustomCard from '@/components/ui/customCard';

export function ExploreSpacesCard() {
  return (
    <CustomCard sx={{ maxWidth: { xs: '100%', sm: 304 } }}>
      <CardActionArea LinkComponent={Link} href={paths.spaces.list}>
        <CardContent>
          <Stack spacing={2} alignItems="center">
            <MenuBookIcon sx={{ fontSize: 48, color: 'primary.main' }} />
            <Typography variant="h6">Explorar Espaços</Typography>
            <Typography variant="body2" color="text.secondary">
              Ver todos os espaços disponíveis
            </Typography>
          </Stack>
        </CardContent>
      </CardActionArea>
    </CustomCard>
  );
}
