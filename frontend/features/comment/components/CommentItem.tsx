'use client';

import { useState } from 'react';
import {
  Box,
  Stack,
  Typography,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Button,
  Chip,
} from '@mui/material';
import { MoreVert, Edit, Delete, Save, Close } from '@mui/icons-material';
import { CommentResponseDto, SpaceMemberResponseDtoSpaceRoleEnum } from '@/lib/generated-api';
import { avatarLetters } from '@/common/utils';
import { transformDate } from '@/common/transform-date';
import { useAuth } from '@/hooks/use-auth';
import { useCurrentSpace } from '@/features/spaces/context/SpaceContext';
import ConfirmDialog from '@/components/ui/confirmDialog';
import { spaceRolesMap } from '@/common/constants';

interface CommentItemProps {
  comment: CommentResponseDto;
  onDelete: (id: string) => Promise<void>;
  onUpdate: (id: string, content: string) => Promise<void>;
}

export function CommentItem({ comment, onDelete, onUpdate }: CommentItemProps) {
  const { user } = useAuth();
  const { canManage } = useCurrentSpace();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(comment.content);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const isAuthor = user?.id === comment.author?.id;
  const canDelete = isAuthor || canManage;
  const canEdit = isAuthor;

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => setAnchorEl(null);

  const handleSave = async () => {
    if (!editContent.trim()) return;
    setIsSaving(true);
    await onUpdate(comment.id, editContent);
    setIsSaving(false);
    setIsEditing(false);
  };

  const handleDelete = async () => {
    setIsSaving(true);
    await onDelete(comment.id);
    setIsSaving(false);
    setIsDeleteDialogOpen(false);
  };

  const { day, hour } = transformDate(comment.createdAt.toString());

  const roleEnum = comment.authorSpaceRole as unknown as SpaceMemberResponseDtoSpaceRoleEnum;
  const roleInfo = roleEnum ? spaceRolesMap[roleEnum] : null;
  const isAuthority = roleEnum === 'OWNER' || roleEnum === 'MODERATOR';

  return (
    <Stack direction="row" spacing={1.5} alignItems="flex-start">
      <Avatar sx={{ width: 32, height: 32, fontSize: 12, bgcolor: 'primary.main' }}>
        {avatarLetters(comment.author?.name ?? '')}
      </Avatar>

      <Box sx={{ flex: 1 }}>
        <Box sx={{ bgcolor: 'background.default', p: 1.5, borderRadius: 2, position: 'relative' }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="subtitle2" fontWeight="bold" fontSize="0.85rem">
                {comment.author?.name}
              </Typography>

              {roleInfo && (
                <Chip
                  label={roleInfo.label}
                  size="small"
                  color={isAuthority ? 'primary' : 'default'}
                  variant="outlined"
                  sx={{ height: 20, fontSize: '0.65rem', fontWeight: 600 }}
                />
              )}
            </Stack>
            <Stack direction="row" alignItems="center">
              <Typography variant="caption" color="text.secondary" sx={{ mr: 1 }}>
                {day} {hour}
              </Typography>

              {(canEdit || canDelete) && !isEditing && (
                <IconButton size="small" onClick={handleMenuOpen} sx={{ p: 0.5, mt: -0.5 }}>
                  <MoreVert fontSize="small" />
                </IconButton>
              )}
            </Stack>
          </Stack>

          {isEditing ? (
            <Stack spacing={1} mt={1}>
              <TextField
                fullWidth
                multiline
                size="small"
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                variant="standard"
              />
              <Stack direction="row" spacing={1} justifyContent="flex-end">
                <Button
                  size="small"
                  startIcon={<Close />}
                  color="inherit"
                  onClick={() => setIsEditing(false)}
                >
                  Cancelar
                </Button>
                <Button
                  size="small"
                  startIcon={<Save />}
                  variant="contained"
                  onClick={handleSave}
                  disabled={isSaving}
                >
                  Salvar
                </Button>
              </Stack>
            </Stack>
          ) : (
            <Typography variant="body2" fontSize="0.9rem" whiteSpace="pre-wrap">
              {comment.content}
            </Typography>
          )}
        </Box>
      </Box>

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        {canEdit && (
          <MenuItem
            onClick={() => {
              handleMenuClose();
              setIsEditing(true);
            }}
          >
            <Edit fontSize="small" sx={{ mr: 1 }} /> Editar
          </MenuItem>
        )}
        {canDelete && (
          <MenuItem
            onClick={() => {
              handleMenuClose();
              setIsDeleteDialogOpen(true);
            }}
            sx={{ color: 'error.main' }}
          >
            <Delete fontSize="small" sx={{ mr: 1 }} /> Excluir
          </MenuItem>
        )}
      </Menu>

      <ConfirmDialog
        open={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleDelete}
        title="Excluir comentário?"
        description="Essa ação não pode ser desfeita."
        confirmText="Excluir"
        variant="danger"
        isLoading={isSaving}
      />
    </Stack>
  );
}
