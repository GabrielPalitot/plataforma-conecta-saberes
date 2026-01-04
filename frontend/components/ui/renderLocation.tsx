import { EventCreateDtoEventTypeEnum } from '@/lib/generated-api';
import { Button } from '@mui/material';
import IconWithText from './iconWithText';
import { Room, Link as LinkIcon } from '@mui/icons-material';

export default function RenderLocation(props: {
  locationOrLink?: string;
  eventType: EventCreateDtoEventTypeEnum;
}) {
  if (!props.locationOrLink) {
    return <IconWithText icon={Room} text="Local não informado" />;
  }

  if (props.eventType === EventCreateDtoEventTypeEnum.Online) {
    return (
      <Button
        variant="outlined"
        size="small"
        startIcon={<LinkIcon />}
        href={props.locationOrLink}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => {
          e.stopPropagation();
        }}
        sx={{
          textTransform: 'none',
          fontWeight: 'normal',
          justifyContent: 'flex-start',
          width: '100%',
        }}
      >
        Acessar evento online
      </Button>
    );
  }

  return <IconWithText icon={Room} text={props.locationOrLink} />;
}
