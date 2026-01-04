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
    Paper,
} from '@mui/material';
import {
    Folder,
    MoreVert,
    Edit,
    Delete,
} from '@mui/icons-material';
import { CategoryResponseDto } from '@/lib/generated-api';
import { useState } from 'react';

interface RepositoryCategoryListItemProps {
    category: CategoryResponseDto;
    onClick: () => void;
    onRename: () => void;
    onDelete: () => void;
}

export function RepositoryCategoryListItem({
    category,
    onClick,
    onRename,
    onDelete,
}: RepositoryCategoryListItemProps) {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleOpenMenu = (event: React.MouseEvent<HTMLElement>) => {
        event.stopPropagation();
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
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
            onClick={onClick}
        >
            <Stack direction="row" alignItems="center" spacing={2}>
                <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
                    <Folder sx={{ color: 'warning.main', fontSize: 24, mr: 2 }} />
                    <Typography variant="body1" fontWeight={600} noWrap>
                        {category.name}
                    </Typography>
                </Box>

                <IconButton size="small" onClick={handleOpenMenu}>
                    <MoreVert fontSize="small" />
                </IconButton>
            </Stack>

            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                onClick={(e) => e.stopPropagation()}
            >
                <MenuItem
                    onClick={() => {
                        handleClose();
                        onRename();
                    }}
                >
                    <ListItemIcon>
                        <Edit fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Renomear</ListItemText>
                </MenuItem>

                <MenuItem
                    onClick={() => {
                        handleClose();
                        onDelete();
                    }}
                    sx={{ color: 'error.main' }}
                >
                    <ListItemIcon>
                        <Delete color="error" fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Excluir</ListItemText>
                </MenuItem>
            </Menu>
        </Paper>
    );
}
