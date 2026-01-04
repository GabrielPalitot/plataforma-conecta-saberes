import { Box, Typography, SvgIconProps } from '@mui/material';
import React from 'react';

interface IconWithTextProps {
  icon: React.ComponentType<SvgIconProps>;
  text: string;
}

export default function IconWithText({ icon: IconComponent, text }: IconWithTextProps) {
  return (
    <Box display="flex" alignItems="center" gap={1}>
      {IconComponent && <IconComponent fontSize="small" />}
      <Typography variant="body2" color="text.primary" noWrap>
        {text}
      </Typography>
    </Box>
  );
}
