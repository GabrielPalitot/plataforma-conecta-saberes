'use client';

import {
    Box,
    IconButton,
    ListItemIcon,
    ListItemText,
    Menu,
    MenuItem,
    Stack,
    Typography,
    Chip,
    Paper,
} from '@mui/material';
import {
    Description,
    Download,
    Image,
    InsertDriveFile,
    MoreVert,
    PictureAsPdf,
    VideoFile,
    Edit,
    DriveFileMove,
    Delete,
    FolderOpen
} from '@mui/icons-material';
import LockIcon from '@mui/icons-material/Lock';
import { ResourceResponseDto } from '@/lib/generated-api';
import { formatBytes, handleStandardDownload } from '@/common/utils';
import { transformDate } from '@/common/transform-date';
import { useState } from 'react';
import { resourcesApi } from '@/common/api-client';

interface RepositoryListItemProps {
    file: ResourceResponseDto;
    onRename: (file: ResourceResponseDto) => void;
    onDelete: (file: ResourceResponseDto) => void;
    onMove: (file: ResourceResponseDto) => void;
    onRestrict: (file: ResourceResponseDto) => void;
    canManage: boolean;
}

const getFileIcon = (mimeType: string) => {
    if (mimeType.includes('pdf')) return <PictureAsPdf sx={{ color: 'error.main', fontSize: 24 }} />;
    if (mimeType.includes('presentation'))
        return <Description sx={{ color: 'warning.main', fontSize: 24 }} />;
    if (mimeType.includes('video'))
        return <VideoFile sx={{ color: 'secondary.main', fontSize: 24 }} />;
    if (mimeType.includes('image')) return <Image sx={{ color: 'primary.main', fontSize: 24 }} />;
    return <InsertDriveFile sx={{ color: 'text.secondary', fontSize: 24 }} />;
};

const getExtension = (filename: string) => {
    return filename.split('.').pop()?.toUpperCase() || 'FILE';
};

export function RepositoryListItem({
    file,
    onRename,
    onDelete,
    onMove,
    onRestrict,
    canManage,
}: RepositoryListItemProps) {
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
        <Paper
            variant="outlined"
            sx={{
                p: 2,
                borderRadius: 2,
                '&:hover': { borderColor: 'primary.main', bgcolor: 'action.hover' },
                cursor: 'pointer',
                mb: 1,
            }}
            onClick={handleClick}
        >
            <Stack direction={{ xs: 'column', md: 'row' }} alignItems="center" spacing={2}>
                <Box sx={{ display: 'flex', alignItems: 'center', flex: { xs: 1, md: 5 }, width: '100%' }}>
                    {getFileIcon(file.mimeType)}
                    <Box ml={2} sx={{ minWidth: 0 }}>
                        <Typography variant="body1" fontWeight={500} noWrap>
                            {file.originalName}
                        </Typography>
                        <Stack direction="row" spacing={1} sx={{ display: { xs: 'flex', md: 'none' }, mt: 0.5 }}>
                            <Typography variant="caption" color="text.secondary">
                                {formatBytes(file.size)}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                • {day} às {hour}
                            </Typography>
                        </Stack>
                    </Box>
                </Box>

                <Box sx={{ flex: 1, display: { xs: 'none', md: 'block' } }}>
                    <Typography variant="body2" color="text.secondary">
                        {formatBytes(file.size)}
                    </Typography>
                </Box>

                <Box sx={{ flex: 2, display: { xs: 'none', md: 'block' } }}>
                    <Typography variant="body2" color="text.secondary">
                        {day} às {hour}
                    </Typography>
                </Box>

                {file.category && (
                    <Box sx={{ flex: 2, display: { xs: 'none', md: 'block' } }}>
                        <Chip
                            icon={<FolderOpen style={{ fontSize: 14 }} />}
                            label={file.category.name}
                            size="small"
                            variant="outlined"
                            sx={{
                                height: 24,
                                maxWidth: 150,
                            }}
                        />
                    </Box>
                )}

                <Box sx={{ ml: 'auto !important' }}>
                    <IconButton size="small" onClick={handleOpenMenu}>
                        <MoreVert fontSize="small" />
                    </IconButton>
                </Box>
            </Stack>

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
                            <LockIcon fontSize="small" />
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
                            <Delete color="error" fontSize="small" />
                        </ListItemIcon>
                        <ListItemText>Excluir</ListItemText>
                    </MenuItem>
                )}
            </Menu>
        </Paper>
    );
}
