'use client';
import { Chip, Stack } from '@mui/material';
import { AttachFile } from '@mui/icons-material';
import { ResourceResponseDto } from '@/lib/generated-api';
import { resourcesApi } from '@/common/api-client';
import { handleStandardDownload } from '@/common/utils';

export function AttachmentChip({ file }: { file: ResourceResponseDto }) {

    const handleDownload = async () => {
        handleStandardDownload(file);
    };

    return (
        <Chip
            icon={<AttachFile sx={{ fontSize: 16 }} />}
            label={file.originalName}
            onClick={handleDownload}
            variant="outlined"
            clickable
            sx={{
                borderRadius: 1,
                bgcolor: 'background.default',
                maxWidth: '100%',
                justifyContent: 'flex-start'
            }}
        />
    );
}