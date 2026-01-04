import { avatarLetters } from '@/common/utils';
import { Avatar, Box, Stack, Typography } from '@mui/material';

export default function PersonWithAvatar({ user }: { user: { name: string; email: string } }) {
  const avatarName = avatarLetters(user.name);
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        direction: 'column',
      }}
    >
      <Avatar
        sx={{
          marginRight: 1,
          backgroundColor: 'text.primary',
          width: { xs: 36, sm: 48 },
          height: { xs: 36, sm: 48 },
        }}
      >
        {avatarName}
      </Avatar>
      <Stack direction="column" alignItems="flex-start">
        <Typography
          variant="body1"
          sx={{
            display: 'block',
            fontWeight: 'bold',
            color: 'text.primary',
            maxWidth: { sm: 220 },
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {user.name}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            display: 'block',
            color: 'text.secondary',
            maxWidth: { sm: 220 },
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {user.email}
        </Typography>
      </Stack>
    </Box>
  );
}
