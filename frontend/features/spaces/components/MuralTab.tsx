'use client';

import { Box, Stack, CircularProgress, Typography, Pagination } from '@mui/material';
import { CreatePostWidget } from './CreatePostWidget';
import { PostCard } from './PostCard';
import { useWallPosts } from '../hooks/useWallPosts';
import { useCurrentSpace } from '../context/SpaceContext';
interface MuralTabProps {
  spaceId: string;
}

export default function MuralTab({ spaceId }: MuralTabProps) {
  const { canManage } = useCurrentSpace();
  const { posts, isLoading, isError, page, totalPages, handlePageChange, isFetching } =
    useWallPosts(spaceId);

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Typography color="error" textAlign="center" py={4}>
        Erro ao carregar o mural. Tente novamente.
      </Typography>
    );
  }

  return (
    <Box>
      <CreatePostWidget spaceId={spaceId} canManage={canManage} />

      <Box sx={{ opacity: isFetching ? 0.6 : 1, transition: 'opacity 0.2s' }}>
        <Stack spacing={2}>
          {posts.length === 0 ? (
            <Typography textAlign="center" color="text.secondary" py={4}>
              Nenhum post no mural ainda. Seja o primeiro!
            </Typography>
          ) : (
            posts.map((post) => <PostCard key={post.id} post={post} />)
          )}
        </Stack>
      </Box>

      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, pb: 2 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, newPage) => handlePageChange(newPage)}
            color="primary"
            disabled={isFetching}
          />
        </Box>
      )}
    </Box>
  );
}
