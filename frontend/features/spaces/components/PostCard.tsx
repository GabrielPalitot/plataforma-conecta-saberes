'use client';

import { useState } from 'react';
import {
  Avatar,
  CardContent,
  CardHeader,
  Chip,
  Stack,
  Typography,
  IconButton,
  TextField,
  Button,
  Tooltip,
  Box,
  Collapse,
} from '@mui/material';
import {
  PushPin,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Save as SaveIcon,
  Close as CancelIcon,
  AttachFile,
  ChatBubbleOutline,
} from '@mui/icons-material';
import { ResourceResponseDto, WallPostResponseDto, WallPostUpdateDto } from '@/lib/generated-api';
import CustomCard from '@/components/ui/customCard';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { collaborationSpacesApi } from '@/common/api-client';
import { toast } from 'react-hot-toast';
import { transformDate } from '@/common/transform-date';
import { spaceRolesMap } from '@/common/constants';
import ConfirmDialog from '@/components/ui/confirmDialog';
import { useCurrentSpace } from '../context/SpaceContext';
import { AttachmentChip } from './AttachmentChip';
import { FileSelectorModal } from '@/features/repository/components/FileSelectorModal';
import { CommentList } from '@/features/comment/components/CommentList';

interface PostCardProps {
  post: WallPostResponseDto;
}

export function PostCard({ post }: PostCardProps) {
  const queryClient = useQueryClient();
  const { canManage, isOwner } = useCurrentSpace();

  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(post.content);

  const [editedAttachments, setEditedAttachments] = useState<ResourceResponseDto[]>([]);
  const [isAttachModalOpen, setIsAttachModalOpen] = useState(false);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [showComments, setShowComments] = useState(false);

  const canDelete = (isOwner || canManage) && (!post.isPinned || isOwner);

  const canEdit = isOwner || canManage;

  const canPin = isOwner || canManage;

  const startEditing = () => {
    setEditedContent(post.content);
    setEditedAttachments(post.attachments || []);
    setIsEditing(true);
  };

  const deleteMutation = useMutation({
    mutationFn: () =>
      collaborationSpacesApi.collaborationSpaceControllerRemoveWallPost({
        postId: post.id,
      }),
    onSuccess: () => {
      toast.success('Post removido.');
      queryClient.invalidateQueries({ queryKey: ['wallPosts', post.spaceId] });
      setIsDeleteModalOpen(false);
    },
    onError: () => toast.error('Erro ao remover post.'),
  });

  const updateMutation = useMutation({
    mutationFn: (data: WallPostUpdateDto) =>
      collaborationSpacesApi.collaborationSpaceControllerUpdateWallPost({
        postId: post.id,
        wallPostUpdateDto: data,
      }),
    onSuccess: () => {
      toast.success('Post atualizado.');
      queryClient.invalidateQueries({ queryKey: ['wallPosts', post.spaceId] });
      setIsEditing(false);
    },
    onError: () => toast.error('Erro ao atualizar post.'),
  });

  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    deleteMutation.mutate();
  };

  const handleSaveContent = () => {
    updateMutation.mutate({
      content: editedContent,
      resourceIds: editedAttachments.map((a) => a.id),
    });
  };

  const removeAttachment = (id: string) => {
    setEditedAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  const handleTogglePin = () => {
    updateMutation.mutate({ isPinned: !post.isPinned });
  };

  const authorRoleLabel = post.authorSpaceRole
    ? spaceRolesMap[post.authorSpaceRole as keyof typeof spaceRolesMap]?.label
    : null;

  const { day, hour } = transformDate(post.createdAt.toString()) || { day: '', hour: '' };

  return (
    <CustomCard>
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: 'primary.main', display: { xs: 'none', sm: 'flex' } }}>
            {post.creator?.name?.charAt(0).toUpperCase()}
          </Avatar>
        }
        action={
          <Stack direction="row" spacing={0}>
            {canPin && !isEditing && (
              <Tooltip title={post.isPinned ? 'Desafixar' : 'Fixar no topo'}>
                <IconButton
                  size="small"
                  onClick={handleTogglePin}
                  color={post.isPinned ? 'primary' : 'default'}
                >
                  <PushPin
                    fontSize="small"
                    sx={{
                      transform: post.isPinned ? 'rotate(0deg)' : 'rotate(45deg)',
                      transition: 'transform 0.2s',
                    }}
                  />
                </IconButton>
              </Tooltip>
            )}
            {canEdit && !isEditing && (
              <Tooltip title="Editar">
                <IconButton size="small" onClick={() => startEditing()}>
                  <EditIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
            {canDelete && !isEditing && (
              <Tooltip title="Excluir">
                <IconButton size="small" onClick={handleDeleteClick} color="error">
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </Stack>
        }
        title={
          <Box>
            <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap" useFlexGap>
              <Typography
                variant="subtitle1"
                fontWeight="bold"
                sx={{ fontSize: { xs: '0.95rem', sm: '1rem' } }}
              >
                {post.creator?.name}
              </Typography>
              {authorRoleLabel && (
                <Chip
                  label={authorRoleLabel}
                  size="small"
                  color="primary"
                  sx={{ height: 20, fontSize: '0.7rem', fontWeight: 600 }}
                />
              )}
              {post.isPinned && (
                <Chip
                  icon={<PushPin sx={{ fontSize: '12px !important' }} />}
                  label="FIXADO"
                  size="small"
                  variant="outlined"
                  sx={{
                    height: 20,
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    color: 'text.secondary',
                    borderColor: 'text.disabled',
                  }}
                />
              )}
            </Stack>
            <Typography variant="caption" color="text.secondary" display="block">
              {day} às {hour}
            </Typography>
          </Box>
        }
        sx={{
          '& .MuiCardHeader-avatar': { marginRight: { xs: 0, sm: 2 } },
          '& .MuiCardHeader-content': { overflow: 'hidden' },
          alignItems: 'flex-start',
          paddingBottom: 1,
        }}
      />

      <CardContent sx={{ pt: 0, pb: 2 }}>
        {isEditing ? (
          <Stack spacing={2}>
            <TextField
              fullWidth
              multiline
              minRows={2}
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              variant="outlined"
              size="small"
            />

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1}
              justifyContent="space-between"
              alignItems={{ xs: 'stretch', sm: 'center' }}
            >
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ gap: 1 }}>
                {editedAttachments.map((file) => (
                  <Chip
                    key={file.id}
                    label={file.originalName}
                    onDelete={() => removeAttachment(file.id)}
                    icon={<AttachFile sx={{ fontSize: 16 }} />}
                    size="small"
                    sx={{ maxWidth: '100%' }}
                  />
                ))}
                <Button
                  startIcon={<AttachFile />}
                  size="small"
                  onClick={() => setIsAttachModalOpen(true)}
                >
                  Anexar
                </Button>
              </Stack>

              <Stack
                direction="row"
                spacing={1}
                justifyContent={{ xs: 'flex-end', sm: 'flex-end' }}
              >
                <Button
                  size="small"
                  startIcon={<CancelIcon />}
                  onClick={() => {
                    setIsEditing(false);
                    setEditedContent(post.content);
                  }}
                  color="inherit"
                >
                  Cancelar
                </Button>
                <Button
                  size="small"
                  variant="contained"
                  startIcon={<SaveIcon />}
                  onClick={handleSaveContent}
                  disabled={updateMutation.isPending}
                >
                  Salvar
                </Button>
              </Stack>
            </Stack>
          </Stack>
        ) : (
          <Box>
            <Typography
              variant="body1"
              color="text.primary"
              sx={{ whiteSpace: 'pre-wrap', fontSize: { xs: '0.95rem', sm: '1rem' } }}
            >
              {post.content}
            </Typography>
            {post.attachments && post.attachments.length > 0 && (
              <Stack direction="row" spacing={1} flexWrap="wrap" mt={2} useFlexGap sx={{ gap: 1 }}>
                {post.attachments.map((file) => (
                  <AttachmentChip key={file.id} file={file} />
                ))}
              </Stack>
            )}
          </Box>
        )}
      </CardContent>

      <Stack direction="row" spacing={1} sx={{ px: 2, pb: 1 }}>
        <Button
          size="small"
          startIcon={<ChatBubbleOutline />}
          color="inherit"
          onClick={() => setShowComments(!showComments)}
          sx={{ textTransform: 'none' }}
        >
          Comentários {post.commentsCount > 0 && `(${post.commentsCount})`}
        </Button>
      </Stack>

      <Collapse in={showComments} unmountOnExit>
        <Box sx={{ px: 2, pb: 2 }}>{showComments && <CommentList postId={post.id} />}</Box>
      </Collapse>

      {isEditing && isAttachModalOpen && (
        <FileSelectorModal
          open={isAttachModalOpen}
          onClose={() => setIsAttachModalOpen(false)}
          spaceId={post.spaceId}
          initialSelected={editedAttachments}
          onSelect={(files) => {
            setEditedAttachments(files);
          }}
        />
      )}

      <ConfirmDialog
        open={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Excluir Post?"
        description="Esta ação removerá permanentemente o post do mural. Você tem certeza?"
        confirmText="Sim, excluir"
        variant="danger"
        isLoading={deleteMutation.isPending}
      />
    </CustomCard>
  );
}
