'use client';

import {
  Box,
  Card,
  CardContent,
  Chip,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  Typography,
} from '@mui/material';
import { transformDate } from '@/common/transform-date';
import {
  Description,
  Download,
  Image,
  InsertDriveFile,
  MoreVert,
  PictureAsPdf,
  VideoFile,
  FolderOpen,
  Edit,
  DriveFileMove,
  Delete,
} from '@mui/icons-material';
import LockIcon from '@mui/icons-material/Lock';
import { ResourceResponseDto } from '@/lib/generated-api';
import { formatBytes, handleStandardDownload } from '@/common/utils';
import { useState } from 'react';
import { resourcesApi } from '@/common/api-client';

interface FileCardProps {
  file: ResourceResponseDto;
  onRename: (file: ResourceResponseDto) => void;
  onDelete: (file: ResourceResponseDto) => void;
  onMove: (file: ResourceResponseDto) => void;
  onRestrict: (file: ResourceResponseDto) => void;
  canManage: boolean;
}

const getFileIcon = (mimeType: string) => {
  if (mimeType.includes('pdf')) return <PictureAsPdf sx={{ color: 'error.main', fontSize: 32 }} />;
  if (mimeType.includes('presentation'))
    return <Description sx={{ color: 'warning.main', fontSize: 32 }} />;
  if (mimeType.includes('video'))
    return <VideoFile sx={{ color: 'secondary.main', fontSize: 32 }} />;
  if (mimeType.includes('image')) return <Image sx={{ color: 'primary.main', fontSize: 32 }} />;
  return <InsertDriveFile sx={{ color: 'text.secondary', fontSize: 32 }} />;
};

const getTypeColor = (type: string) => {
  switch (type) {
    case 'PDF':
      return 'error';
    case 'PPTX':
      return 'warning';
    case 'VIDEO':
      return 'secondary';
    case 'IMAGE':
      return 'primary';
    default:
      return 'default';
  }
};
const getExtension = (filename: string) => {
  return filename.split('.').pop()?.toUpperCase() || 'FILE';
};
export function FileCard({
  file,
  onRename,
  onDelete,
  onMove,
  onRestrict,
  canManage,
}: FileCardProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const fileType = getExtension(file.originalName);
  const { day, hour } = transformDate(file.updatedAt);

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleClick = async () => {
    try {
      const response = await resourcesApi.resourceControllerDownloadResource({
        resourceId: file.id,
      });

      const { url } = response.data.data;

      let finalUrl = url;

      if (!url.startsWith('http')) {
        const cleanPath = url.startsWith('/') ? url.slice(1) : url;
        const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '');
        finalUrl = `${baseUrl}/${cleanPath}`;
      }

      window.open(finalUrl, '_blank');
    } catch (error) {
      console.error('Error Opening file:', error);
    }
  };

  const handleDownload = async () => {
    handleClose();
    handleStandardDownload(file);
  };

  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: 2,
        '&:hover': { borderColor: 'primary.main' },
        cursor: 'pointer',
        position: 'relative',
      }}
      onClick={handleClick}
    >
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ minWidth: 0, flex: 1 }}>
            {getFileIcon(file.mimeType)}
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="subtitle1" fontWeight={600} noWrap>
                {file.originalName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {formatBytes(file.size)}
              </Typography>
            </Box>
          </Stack>
          <IconButton size="small" onClick={handleOpenMenu} sx={{ flexShrink: 0 }}>
            <MoreVert fontSize="small" />
          </IconButton>
        </Stack>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mt={2}>
          <Stack direction="row" spacing={1}>
            <Chip
              label={fileType}
              size="small"
              color={getTypeColor(file.mimeType) as any}
              sx={{ fontWeight: 600, fontSize: '0.7rem', height: 20, borderRadius: 1 }}
              variant="filled"
            />
            {file.category && (
              <Chip
                icon={<FolderOpen style={{ fontSize: 14 }} />}
                label={file.category.name}
                size="small"
                variant="outlined"
                sx={{
                  fontSize: '0.7rem',
                  height: 20,
                  borderRadius: 1,
                  maxWidth: 120,
                  color: 'text.secondary',
                  borderColor: 'divider',
                }}
              />
            )}
          </Stack>
          <Typography variant="caption" color="text.secondary">
            {day} às {hour}
          </Typography>
        </Stack>
        <Typography variant="caption" color="text.secondary" display="block" mt={1}>
          Enviado por {file.uploader?.name || 'Desconhecido'}
        </Typography>
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          onClick={(e) => e.stopPropagation()}
        >
          <MenuItem onClick={handleDownload}>
            <ListItemIcon>
              <Download fontSize="small" />
            </ListItemIcon>
            <ListItemText>Baixar</ListItemText>
          </MenuItem>

          {canManage && (
            <MenuItem
              onClick={() => {
                handleClose();
                onRename(file);
              }}
            >
              <ListItemIcon>
                <Edit fontSize="small" />
              </ListItemIcon>
              <ListItemText>Renomear</ListItemText>
            </MenuItem>
          )}

          {canManage && (
            <MenuItem
              onClick={() => {
                handleClose();
                onMove(file);
              }}
            >
              <ListItemIcon>
                <DriveFileMove fontSize="small" />
              </ListItemIcon>
              <ListItemText>Mover</ListItemText>
            </MenuItem>
          )}

          {canManage && (
            <MenuItem
              onClick={() => {
                handleClose();
                onRestrict(file);
              }}
            >
              <ListItemIcon>
                <LockIcon />
              </ListItemIcon>
              <ListItemText>Restringir (Ocultar)</ListItemText>
            </MenuItem>
          )}

          {canManage && (
            <MenuItem
              onClick={() => {
                handleClose();
                onDelete(file);
              }}
              sx={{ color: 'error.main' }}
            >
              <ListItemIcon>
                <Delete color="error" />
              </ListItemIcon>
              <ListItemText>Excluir</ListItemText>
            </MenuItem>
          )}
        </Menu>
      </CardContent>
    </Card>
  );
}
