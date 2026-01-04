import { Box, Button, Stack } from '@mui/material';
import CustomCard from './customCard';
import CustomTitle from './customTitle';
import CustomSubTitle from './customSubtitle';
import AddIcon from '@mui/icons-material/Add';

export interface ManagerCardProps {
  title: string;
  subtitle: string;
  buttonText?: string;
  isAdd?: boolean;
  children?: React.ReactNode;
  onButtonClick: () => void;
}

export default function ManagerCard(props: ManagerCardProps) {
  return (
    <CustomCard>
      <Box sx={{ padding: '16px' }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={2}
        >
          <Stack>
            <CustomTitle title={props.title} />
            <CustomSubTitle subtitle={props.subtitle} />
          </Stack>
          <Button
            variant="contained"
            color="primary"
            onClick={props.onButtonClick}
            sx={{
              textTransform: 'none',
              fontSize: '16px',
              width: { xs: '100%', sm: 'auto' },
            }}
            startIcon={props.isAdd ? <AddIcon sx={{ width: '24px', height: '24px' }} /> : <></>}
          >
            {props.buttonText || 'Gerenciar'}
          </Button>
        </Stack>
      </Box>
      {props.children}
    </CustomCard>
  );
}
