import { Link as MuiLink, Typography, Breadcrumbs, Stack, Button, Paper } from '@mui/material';
import { ArrowBack, NavigateNext, Home, FolderOpen } from '@mui/icons-material';
import { CategoryResponseDto } from '@/lib/generated-api';

interface RepositoryBreadcrumbsProps {
  currentCategoryId: string | null;
  onCategoryChange: (id: string | null) => void;
  categories: CategoryResponseDto[];
}

export function RepositoryBreadcrumbs({
  currentCategoryId,
  onCategoryChange,
  categories,
}: RepositoryBreadcrumbsProps) {
  const currentCategory = currentCategoryId
    ? categories.find((c) => c.id === currentCategoryId)
    : null;

  return (
    <Paper
      elevation={0}
      sx={{ p: 2, mb: 3, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}
    >
      <Stack direction="row" alignItems="center" spacing={2}>
        {currentCategoryId && (
          <Button
            startIcon={<ArrowBack />}
            onClick={() => onCategoryChange(null)}
            variant="outlined"
            size="small"
          >
            Voltar
          </Button>
        )}

        <Breadcrumbs separator={<NavigateNext fontSize="small" />}>
          <MuiLink
            component="button"
            underline="hover"
            color={currentCategoryId ? 'primary' : 'text.primary'}
            onClick={() => onCategoryChange(null)}
            sx={{
              display: 'flex',
              alignItems: 'center',
              fontWeight: currentCategoryId ? 400 : 600,
            }}
          >
            <Home sx={{ mr: 0.5 }} fontSize="inherit" />
            Raiz
          </MuiLink>
          {currentCategory && (
            <Typography
              sx={{ display: 'flex', alignItems: 'center' }}
              color="text.primary"
              fontWeight={600}
            >
              <FolderOpen sx={{ mr: 0.5 }} fontSize="inherit" />
              {currentCategory.name}
            </Typography>
          )}
        </Breadcrumbs>
      </Stack>
    </Paper>
  );
}
