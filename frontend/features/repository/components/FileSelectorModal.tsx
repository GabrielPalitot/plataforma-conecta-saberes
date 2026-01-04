'use client';

import { useState, useMemo, useEffect } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Checkbox,
    Typography,
    Box,
    CircularProgress,
    Stack,
    IconButton,
    Breadcrumbs,
    Link as MuiLink,
    Divider,
} from '@mui/material';
import {
    InsertDriveFile,
    Folder,
    ArrowBack,
    NavigateNext,
    Home,
    PictureAsPdf,
    Image,
    VideoFile,
    Description,
} from '@mui/icons-material';
import { ResourceResponseDto, ResourceResponseDtoStatusEnum } from '@/lib/generated-api';
import { Searcher } from '@/components/ui/searcher';
import { useDebounce } from '@/hooks/use-debounce';
import { formatBytes } from '@/common/utils';
import { useRepository } from '../hooks/use-repository';

interface FileSelectorModalProps {
    open: boolean;
    onClose: () => void;
    spaceId: string;
    onSelect: (selectedFiles: ResourceResponseDto[]) => void;
    initialSelected?: ResourceResponseDto[];
}

const getFileIcon = (mimeType: string) => {
    if (mimeType.includes('pdf')) return <PictureAsPdf color="error" />;
    if (mimeType.includes('presentation')) return <Description color="warning" />;
    if (mimeType.includes('video')) return <VideoFile color="secondary" />;
    if (mimeType.includes('image')) return <Image color="primary" />;
    return <InsertDriveFile color="action" />;
};

export function FileSelectorModal({
    open,
    onClose,
    spaceId,
    onSelect,
    initialSelected = [],
}: FileSelectorModalProps) {
    const [currentCategoryId, setCurrentCategoryId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const debouncedSearch = useDebounce(searchTerm, 500);

    const [selectedFiles, setSelectedFiles] = useState<ResourceResponseDto[]>([]);

    const { resourcesData, categories, isLoading } = useRepository({
        spaceId,
        currentCategoryId: currentCategoryId,
        search: debouncedSearch,
        status: ResourceResponseDtoStatusEnum.Approved,
        enabled: open,
    });

    const currentCategory = categories.find((c) => c.id === currentCategoryId);

    const isSearching = debouncedSearch.length > 0;


    const displayedCategories = useMemo(() => {
        if (isSearching || currentCategoryId) return [];
        return categories;
    }, [categories, isSearching, currentCategoryId]);

    const displayedFiles = resourcesData?.resources || [];

    useEffect(() => {
        if (open) {
            setSelectedFiles(initialSelected);
        }
    }, [open, initialSelected]);


    const handleToggleFile = (file: ResourceResponseDto) => {
        const isSelected = selectedFiles.some((f) => f.id === file.id);
        if (isSelected) {
            setSelectedFiles((prev) => prev.filter((f) => f.id !== file.id));
        } else {
            setSelectedFiles((prev) => [...prev, file]);
        }
    };

    const handleConfirm = () => {
        onSelect(selectedFiles);
        onClose();
        setSearchTerm('');
        setCurrentCategoryId(null);
        setSelectedFiles([]);
    };

    const handleClose = () => {
        setSearchTerm('');
        setCurrentCategoryId(null);
        setSelectedFiles([]);
        onClose();
    };

    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm" scroll="paper">
            <DialogTitle>Anexar Arquivo</DialogTitle>

            <Box sx={{ px: 3, pb: 2 }}>
                <Stack spacing={2}>
                    {/* Barra de Busca */}
                    <Searcher
                        value={searchTerm}
                        onChange={setSearchTerm}
                        placeholder="Buscar arquivos no repositório..."
                    />

                    {/* Navegação / Breadcrumbs */}
                    {!isSearching && (
                        <Stack direction="row" alignItems="center" spacing={1}>
                            {currentCategoryId && (
                                <IconButton size="small" onClick={() => setCurrentCategoryId(null)}>
                                    <ArrowBack fontSize="small" />
                                </IconButton>
                            )}
                            <Breadcrumbs separator={<NavigateNext fontSize="small" />}>
                                <MuiLink
                                    component="button"
                                    underline="hover"
                                    color={currentCategoryId ? 'inherit' : 'primary'}
                                    onClick={() => setCurrentCategoryId(null)}
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        fontWeight: currentCategoryId ? 400 : 600,
                                        fontSize: '0.875rem',
                                    }}
                                >
                                    <Home sx={{ mr: 0.5, fontSize: 18 }} />
                                    Raiz
                                </MuiLink>
                                {currentCategory && (
                                    <Typography
                                        sx={{ display: 'flex', alignItems: 'center', fontSize: '0.875rem' }}
                                        color="text.primary"
                                        fontWeight={600}
                                    >
                                        <Folder sx={{ mr: 0.5, fontSize: 18 }} />
                                        {currentCategory.name}
                                    </Typography>
                                )}
                            </Breadcrumbs>
                        </Stack>
                    )}
                </Stack>
            </Box>

            <Divider />

            <DialogContent sx={{ minHeight: 300, p: 0 }}>
                {isLoading ? (
                    <Box display="flex" justifyContent="center" alignItems="center" height={300}>
                        <CircularProgress />
                    </Box>
                ) : displayedCategories.length === 0 && displayedFiles.length === 0 ? (
                    <Box display="flex" justifyContent="center" alignItems="center" height={300}>
                        <Typography color="text.secondary">Esta pasta está vazia.</Typography>
                    </Box>
                ) : (
                    <List disablePadding>
                        {displayedCategories.map((category) => (
                            <ListItem
                                key={category.id}
                                disablePadding
                                onClick={() => setCurrentCategoryId(category.id)}
                                sx={{
                                    cursor: 'pointer',
                                    '&:hover': { bgcolor: 'action.hover' },
                                }}
                            >
                                <Box
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        width: '100%',
                                        px: 3,
                                        py: 1.5,
                                    }}
                                >
                                    <ListItemIcon sx={{ minWidth: 40 }}>
                                        <Folder color="warning" />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={category.name}
                                        primaryTypographyProps={{ fontWeight: 500 }}
                                        secondary={`${category.resourceCount} itens`}
                                    />
                                    <NavigateNext color="action" fontSize="small" />
                                </Box>
                            </ListItem>
                        ))}

                        {displayedFiles.map((file) => {
                            const isSelected = selectedFiles.some((f) => f.id === file.id);
                            return (
                                <ListItem
                                    key={file.id}

                                    onClick={() => handleToggleFile(file)}
                                    sx={{ px: 3 }}
                                >
                                    <ListItemIcon sx={{ minWidth: 40 }}>
                                        <Checkbox
                                            edge="start"
                                            checked={isSelected}
                                            tabIndex={-1}
                                            disableRipple
                                            inputProps={{ 'aria-labelledby': file.id }}
                                        />
                                    </ListItemIcon>
                                    <ListItemIcon sx={{ minWidth: 40 }}>{getFileIcon(file.mimeType)}</ListItemIcon>
                                    <ListItemText
                                        primary={file.originalName}
                                        secondary={formatBytes(file.size)}
                                        primaryTypographyProps={{
                                            noWrap: true,
                                            fontWeight: isSelected ? 600 : 400,
                                            color: isSelected ? 'primary.main' : 'text.primary',
                                        }}
                                    />
                                </ListItem>
                            );
                        })}
                    </List>
                )}
            </DialogContent>

            <Divider />

            <DialogActions sx={{ p: 2, justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                    {selectedFiles.length} arquivo(s) selecionado(s)
                </Typography>
                <Box>
                    <Button onClick={handleClose} color="inherit" sx={{ mr: 1 }}>
                        Cancelar
                    </Button>
                    <Button
                        onClick={handleConfirm}
                        variant="contained"
                        disabled={selectedFiles.length === 0}
                    >
                        Anexar
                    </Button>
                </Box>
            </DialogActions>
        </Dialog>
    );
}