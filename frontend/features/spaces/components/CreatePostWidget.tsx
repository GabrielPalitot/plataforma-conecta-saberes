import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  CircularProgress,
  FormControlLabel,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { AttachFile, PushPin, Send } from '@mui/icons-material';
import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useWallPosts } from '../hooks/useWallPosts';
import { ResourceResponseDto } from '@/lib/generated-api';
import { FileSelectorModal } from '@/features/repository/components/FileSelectorModal';

export function CreatePostWidget({ spaceId, canManage }: { spaceId: string; canManage: boolean }) {
  const { user } = useAuth();
  const { createPost, isCreating } = useWallPosts(spaceId);
  const [notifyMembers, setNotifyMembers] = useState(false);

  const [isAttachModalOpen, setIsAttachModalOpen] = useState(false);
  const [attachments, setAttachments] = useState<ResourceResponseDto[]>([]);

  const [isPinned, setIsPinned] = useState(false);
  const [content, setContent] = useState('');

  const handleSubmit = () => {
    if (!content.trim()) return;

    createPost(
      {
        content,
        isPinned,
        authorId: user?.id || '',
        resourceIds: attachments.map(a => a.id),
        notifyMembers: notifyMembers,
      },
      {
        onSuccess: () => {
          setContent('');
          setIsPinned(false);
          setAttachments([]);
          setNotifyMembers(false);
        },
      },
    );
  };

  const removeAttachment = (id: string) => {
    setAttachments(prev => prev.filter(a => a.id !== id));
  };

  const canPin = canManage;

  return (
    <Card elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 3, mb: 3 }}>
      <CardContent>
        <Stack direction="row" spacing={2} alignItems="flex-start">
          <Avatar sx={{ bgcolor: 'primary.main', display: { xs: 'none', sm: 'flex' } }}>
            {user?.name?.charAt(0).toUpperCase()}
          </Avatar>
          <Box sx={{ flexGrow: 1, width: '100%' }}>
            <Box
              sx={{
                position: 'relative',
                border: '1px solid #e0e0e0',
                borderRadius: 1,
                p: 1,
                mb: 2,
              }}
            >
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  position: 'absolute',
                  top: -10,
                  left: 10,
                  bgcolor: 'background.paper',
                  px: 0.5,
                }}
              >
                Compartilhe Aqui
              </Typography>
              <TextField
                fullWidth
                multiline
                minRows={3}
                placeholder="Compartilhe algo com a turma..."
                variant="standard"
                InputProps={{ disableUnderline: true }}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                disabled={isCreating}
              />
            </Box>

            {attachments.length > 0 && (
              <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 2 }}>
                {attachments.map(file => (
                  <Chip
                    key={file.id}
                    label={file.originalName}
                    onDelete={() => removeAttachment(file.id)}
                    icon={<AttachFile />}
                    size="small"
                    sx={{ maxWidth: '100%' }}
                  />
                ))}
              </Stack>
            )}

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              justifyContent="space-between"
              alignItems={{ xs: 'stretch', sm: 'center' }}
              spacing={2}
            >
              <Stack direction="row" spacing={1} justifyContent={{ xs: 'space-between', sm: 'flex-start' }}>
                {canPin ? (
                  <Button
                    variant={isPinned ? 'contained' : 'outlined'}
                    color={isPinned ? 'primary' : 'inherit'}
                    startIcon={<PushPin />}
                    onClick={() => setIsPinned(!isPinned)}
                    disabled={isCreating}
                    sx={{
                      textTransform: 'none',
                      borderColor: isPinned ? 'primary.main' : '#e0e0e0',
                      color: isPinned ? 'background.paper' : 'text.secondary',
                      flex: { xs: 1, sm: 'none' }
                    }}
                  >
                    {isPinned ? 'FIXADO' : 'FIXAR'}
                  </Button>
                ) : (
                  <Box />
                )}

                <Button
                  startIcon={<AttachFile />}
                  onClick={() => setIsAttachModalOpen(true)}
                  color="inherit"
                  sx={{ textTransform: 'none', color: 'text.secondary', flex: { xs: 1, sm: 'none' } }}
                >
                  Anexar
                </Button>
                
                {canManage && (
                   <FormControlLabel 
                      control={
                        <Checkbox 
                           checked={notifyMembers} 
                           onChange={(e) => setNotifyMembers(e.target.checked)} 
                           size="small"
                        />
                      } 
                      label={<Typography variant="caption">Notificar todos por e-mail</Typography>}
                   />
               )}
              </Stack>

              <Button
                variant="contained"
                endIcon={isCreating ? <CircularProgress size={20} color="inherit" /> : <Send />}
                disabled={!content.trim() || isCreating}
                onClick={handleSubmit}
                sx={{ textTransform: 'none', fontWeight: 600 }}
              >
                PUBLICAR
              </Button>
            </Stack>
          </Box>
        </Stack>
      </CardContent >

      {isAttachModalOpen && (
        <FileSelectorModal
          open={isAttachModalOpen}
          onClose={() => setIsAttachModalOpen(false)}
          spaceId={spaceId}
          initialSelected={attachments}
          onSelect={(files) => setAttachments(files)}
        />
      )}
    </Card >
  );
}
