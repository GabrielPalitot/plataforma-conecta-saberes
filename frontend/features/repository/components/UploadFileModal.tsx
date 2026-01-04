'use client';

import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
  Typography,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
} from '@mui/material';
import { CloudUpload, InsertDriveFile } from '@mui/icons-material';
import { useDropzone } from 'react-dropzone';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { resourcesApi } from '@/common/api-client';
import toast from 'react-hot-toast';
import { CategoryResponseDto } from '@/lib/generated-api';

const schema = z.object({
  categoryId: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

interface UploadFileModalProps {
  open: boolean;
  onClose: () => void;
  spaceId: string;
  currentCategoryId: string | null;
  categories: CategoryResponseDto[];
  preSelectedFile?: File | null;
}

export function UploadFileModal({
  open,
  onClose,
  spaceId,
  currentCategoryId,
  categories,
  preSelectedFile,
}: UploadFileModalProps) {
  const queryClient = useQueryClient();
  const [file, setFile] = useState<File | null>(null);

  const { control, handleSubmit, setValue, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      categoryId: currentCategoryId || '',
    },
  });

  useEffect(() => {
    if (open) {
      if (preSelectedFile) {
        setFile(preSelectedFile);
      } else {
        setFile(null);
      }
      setValue('categoryId', currentCategoryId || '');
    }
  }, [open, preSelectedFile, currentCategoryId, setValue]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setFile(acceptedFiles[0]);
      }
    },
    multiple: false,
  });

  const mutation = useMutation({
    mutationFn: async (data: FormValues) => {
      if (!file) throw new Error('Selecione um arquivo');

      return resourcesApi.resourceControllerUploadFile({
        spaceId,
        categoryId: data.categoryId || undefined,
        file: file,
      });
    },
    onSuccess: () => {
      toast.success('Upload concluído!');
      queryClient.invalidateQueries({ queryKey: ['resources', spaceId] });
      handleClose();
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.data?.message || 'Erro no upload.');
    },
  });

  const handleClose = () => {
    reset();
    setFile(null);
    onClose();
  };

  const onSubmit = (data: FormValues) => {
    if (!file) {
      toast.error('Por favor, selecione um arquivo.');
      return;
    }
    mutation.mutate(data);
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>Fazer Upload de Arquivo</DialogTitle>
        <DialogContent>
          <Stack spacing={3} mt={1}>
            <Box
              {...getRootProps()}
              sx={{
                border: '2px dashed',
                borderColor: isDragActive ? 'primary.main' : 'grey.400',
                borderRadius: 2,
                p: 4,
                textAlign: 'center',
                bgcolor: isDragActive ? 'primary.50' : 'background.default',
                cursor: 'pointer',
                transition: 'all 0.2s',
                '&:hover': {
                  borderColor: 'primary.main',
                  bgcolor: 'action.hover',
                },
              }}
            >
              <input {...getInputProps()} />
              {file ? (
                <Stack alignItems="center" spacing={1}>
                  <InsertDriveFile color="primary" sx={{ fontSize: 48 }} />
                  <Typography variant="subtitle1" fontWeight={600}>
                    {file.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </Typography>
                  <Button
                    size="small"
                    color="error"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFile(null);
                    }}
                  >
                    Remover
                  </Button>
                </Stack>
              ) : (
                <Stack alignItems="center" spacing={1}>
                  <CloudUpload sx={{ fontSize: 48, color: 'text.secondary' }} />
                  <Typography color="text.secondary">
                    Arraste e solte um arquivo aqui, ou clique para selecionar
                  </Typography>
                </Stack>
              )}
            </Box>

            <Controller
              name="categoryId"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth>
                  <InputLabel shrink>Salvar em (Opcional)</InputLabel>
                  <Select {...field} label="Salvar em (Opcional)" displayEmpty>
                    <MenuItem value="">
                      <em>Raiz (Sem pasta)</em>
                    </MenuItem>
                    {categories.map((cat) => (
                      <MenuItem key={cat.id} value={cat.id}>
                        {cat.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              )}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="inherit">
            Cancelar
          </Button>
          <Button type="submit" variant="contained" disabled={mutation.isPending || !file}>
            {mutation.isPending ? <CircularProgress size={24} /> : 'Enviar'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
