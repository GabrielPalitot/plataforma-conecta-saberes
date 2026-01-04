'use client';

import { useState } from 'react';
import {
    IconButton,
    Menu,
    MenuItem,
    Stack,
    Typography,
    Switch,
    ToggleButton,
    ToggleButtonGroup,
    Divider,
    Box,
    Tooltip
} from '@mui/material';
import {
    AccessibilityNew,
    DarkMode,
    LightMode,
    FormatSize
} from '@mui/icons-material';
import { useAccessibility } from '@/features/accessibility/context/AccessibilityContext';

export default function AccessibilityMenu() {
    const { mode, toggleMode, fontSizeLevel, setFontSizeLevel } = useAccessibility();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <>
            <Tooltip title="Acessibilidade e Tema">
                <IconButton onClick={handleOpen} color="inherit">
                    <AccessibilityNew />
                </IconButton>
            </Tooltip>

            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                PaperProps={{
                    sx: { width: 300, p: 2 }
                }}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                    APARÊNCIA
                </Typography>

                <Stack direction="row" alignItems="center" justifyContent="space-between" mb={2}>
                    <Box display="flex" alignItems="center" gap={1}>
                        {mode === 'dark' ? <DarkMode fontSize="small" /> : <LightMode fontSize="small" />}
                        <Typography>Modo Escuro</Typography>
                    </Box>
                    <Switch
                        checked={mode === 'dark'}
                        onChange={toggleMode}
                        color="primary"
                    />
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                    TAMANHO DA FONTE
                </Typography>

                <Stack spacing={1}>
                    <Box display="flex" alignItems="center" gap={1} mb={1}>
                        <FormatSize fontSize="small" />
                        <Typography>Ajustar Texto</Typography>
                    </Box>

                    <ToggleButtonGroup
                        value={fontSizeLevel}
                        exclusive
                        onChange={(_, newSize) => {
                            if (newSize) setFontSizeLevel(newSize);
                        }}
                        fullWidth
                        size="small"
                    >
                        <ToggleButton value="small">A-</ToggleButton>
                        <ToggleButton value="medium">Padrão</ToggleButton>
                        <ToggleButton value="large">A+</ToggleButton>
                    </ToggleButtonGroup>
                </Stack>

            </Menu>
        </>
    );
}