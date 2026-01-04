import { Box, Tabs, Tab, Stack, Badge } from '@mui/material';

interface RepositoryTabsProps {
  activeTab: number;
  onTabChange: (newValue: number) => void;
  canModerate: boolean;
  pendingCount: number;
}

export function RepositoryTabs({
  activeTab,
  onTabChange,
  canModerate,
  pendingCount,
}: RepositoryTabsProps) {
  return (
    <Box
      sx={{
        borderBottom: 1,
        borderColor: 'divider',
        mb: 3,
        bgcolor: 'background.paper',
        borderRadius: 2,
        px: 2,
      }}
    >
      <Tabs value={activeTab} onChange={(_, v) => onTabChange(v)}>
        <Tab label="Arquivos Aprovados" />
        {canModerate && (
          <Tab
            label={
              <Stack direction="row" spacing={2} alignItems="center">
                <span>Pendentes de Aprovação</span>
                {pendingCount > 0 && (
                  <Badge badgeContent={pendingCount} color="warning" showZero={false} />
                )}
              </Stack>
            }
          />
        )}
      </Tabs>
    </Box>
  );
}
