import { Tab, Tabs, useMediaQuery, useTheme } from '@mui/material';
import CustomCard from './customCard';

export interface TabsPanelProps {
  value: number;
  handleChange: (event: React.SyntheticEvent, newValue: number) => void;
  tabs?: { label: string; id: string }[];
}

export default function TabsPanel({ value, handleChange, tabs }: TabsPanelProps) {
  const theme = useTheme();

  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const tabsVariant = isSmallScreen ? 'scrollable' : 'fullWidth';

  return (
    <CustomCard>
      <Tabs
        value={value}
        onChange={handleChange}
        indicatorColor="primary"
        textColor="inherit"
        variant={tabsVariant}
        scrollButtons="auto"
        allowScrollButtonsMobile
        aria-label="Painel de Gestão"
      >
        {tabs?.map((tab) => (
          <Tab key={tab.id} label={tab.label} />
        ))}
      </Tabs>
    </CustomCard>
  );
}
