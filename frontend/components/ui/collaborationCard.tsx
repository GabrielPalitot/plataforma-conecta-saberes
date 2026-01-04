import { Box, CardContent, Stack, Typography } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import CustomTitle from './customTitle';
import CustomSubTitle from './customSubtitle';
import { UpComingEventResponseDto } from '@/lib/generated-api';
import { transformDate } from '@/common/transform-date';
import ClickCustomCard from './clickCustomCard';
import { useRouter } from 'next/navigation';
import { paths } from '@/common/paths';
export type CollaborationCardProps = {
  id: string;
  title: string;
  discipline?: string;
  course?: string;
  members?: number;
  nextEvent?: UpComingEventResponseDto;
};

export default function CollaborationCard(props: CollaborationCardProps) {
  const router = useRouter();
  const discipline = props.discipline ? `${props.discipline}` : '';
  const course = props.course ? `${props.course}` : '';
  const subheader = [discipline, course].filter(Boolean).join(' - ');
  const { day, hour } = transformDate(props.nextEvent?.eventStartDate.toString() || '') || {};
  const handleCardClick = () => {
    router.push(paths.spaces.details(props.id));
  };
  return (
    <ClickCustomCard onClick={handleCardClick}>
      <CardContent>
        <Box>
          <CustomTitle title={props.title} />
          {subheader && <CustomSubTitle subtitle={subheader} />}
        </Box>
      </CardContent>

      <CardContent>
        <Stack
          sx={{
            display: 'flex',
            gap: 1,
            justifyContent: 'space-between',
            flexDirection: { xs: 'column', sm: 'row' },
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <PeopleIcon />
            <Typography variant="body2" color="text.secondary">
              {props.members ?? 0} membro(s)
            </Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary">
            {props.nextEvent ? (
              <>
                {props.nextEvent.eventTitle} - {day} {hour}
              </>
            ) : (
              'Nenhum evento próximo'
            )}
          </Typography>
        </Stack>
      </CardContent>
    </ClickCustomCard>
  );
}
