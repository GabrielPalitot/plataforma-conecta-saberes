import CustomCard from '@/components/ui/customCard';
import PersonWithAvatar from '@/components/ui/personWithAvatar';
import { UserResponseDto } from '@/lib/generated-api';
import { CardContent, Stack, Typography } from '@mui/material';

export default function OrganizerCard({ organizer }: { organizer?: UserResponseDto }) {
  if (!organizer) {
    return (
      <CustomCard>
        <CardContent>No organizer info</CardContent>
      </CustomCard>
    );
  }
  return (
    <CustomCard>
      <CardContent>
        <Stack spacing={2} mb={2}>
          <Typography variant="h6" gutterBottom>
            Organizador
          </Typography>
          <PersonWithAvatar user={organizer} />
        </Stack>
      </CardContent>
    </CustomCard>
  );
}
