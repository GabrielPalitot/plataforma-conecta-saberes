'use client';

import { Box, Stack, Typography, TextField, IconButton, CircularProgress } from '@mui/material';
import { Send } from '@mui/icons-material';
import { useState } from 'react';
import { useComments } from '../hooks/useComments';
import { CommentItem } from './CommentItem';

export function CommentList({ postId }: { postId: string }) {
  const { comments, isLoading, addComment, isAdding, deleteComment, updateComment } =
    useComments(postId);
  const [text, setText] = useState('');

  const handleSend = async () => {
    if (!text.trim()) return;
    await addComment(text);
    setText('');
  };

  return (
    <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
      <Stack spacing={2} sx={{ mb: 2, maxHeight: 300, overflowY: 'auto' }}>
        {isLoading ? (
          <CircularProgress size={20} sx={{ alignSelf: 'center' }} />
        ) : comments.length === 0 ? (
          <Typography variant="caption" color="text.secondary" textAlign="center">
            Seja o primeiro a comentar.
          </Typography>
        ) : (
          comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              onDelete={async (id: string) => {
                await deleteComment(id);
              }}
              onUpdate={async (id: string, content: string) => {
                await updateComment({ id, content });
              }}
            />
          ))
        )}
      </Stack>

      <Stack direction="row" spacing={1} alignItems="center">
        <TextField
          size="small"
          fullWidth
          placeholder="Escreva um comentário..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          disabled={isAdding}
        />
        <IconButton color="primary" onClick={handleSend} disabled={!text.trim() || isAdding}>
          {isAdding ? <CircularProgress size={20} /> : <Send />}
        </IconButton>
      </Stack>
    </Box>
  );
}
