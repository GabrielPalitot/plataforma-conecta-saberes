'use client';

import { useState } from 'react';
import { Box, Backdrop, Typography, Grid } from '@mui/material';
import { CloudUpload } from '@mui/icons-material';
import { useDropzone } from 'react-dropzone';

import { RepositoryBreadcrumbs } from './RepositoryBreadcrumbs';
import { RepositoryStats } from './RepositoryStats';
import { RepositoryToolbar } from './RepositoryToolbar';
import { RepositoryContent } from './RepositoryContent';
import { RepositoryTabs } from './RepositoryTabs';
import { CategoryResponseDto, ResourceResponseDto, TotalResumeDto } from '@/lib/generated-api';
import { CreateCategoryModal } from './CreateCategoryModal';
import { UploadFileModal } from './UploadFileModal';
import { RenameModal } from './RenameModal';
import { MoveFileModal } from './MoveFileModal';
import { useRepositoryMutations } from '../hooks/use-repository-mutations';
import ConfirmDialog from '@/components/ui/confirmDialog';

interface RepositoryMainViewProps {
  spaceId: string;
  currentCategoryId: string | null;
  onCategoryChange: (id: string | null) => void;
  canManage: boolean;
  categories: CategoryResponseDto[];
  allCategories: CategoryResponseDto[];
  files: ResourceResponseDto[];
  searchTerm: string;
  onSearchChange: (term: string) => void;
  isLoading: boolean;
  totalResume ?: TotalResumeDto;
}

export function RepositoryMainView({
  spaceId,
  currentCategoryId,
  onCategoryChange,
  canManage,
  categories,
  allCategories,
  files,
  searchTerm,
  onSearchChange,
  isLoading,
  totalResume,
}: RepositoryMainViewProps) {
  const { rename, isRenaming, move, isMoving, remove, isDeleting, restrict } =
    useRepositoryMutations(spaceId);

  const [isCreateCategoryOpen, setIsCreateCategoryOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [droppedFile, setDroppedFile] = useState<File | null>(null);

  const [renameModal, setRenameModal] = useState<{
    open: boolean;
    type: 'file' | 'cat';
    id: string;
    name: string;
  }>({ open: false, type: 'file', id: '', name: '' });

  const [moveModal, setMoveModal] = useState<{ open: boolean; fileId: string }>({
    open: false,
    fileId: '',
  });

  const [deleteModal, setDeleteModal] = useState<{
    open: boolean;
    type: 'file' | 'cat';
    id: string;
  }>({ open: false, type: 'file', id: '' });

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setDroppedFile(acceptedFiles[0]);
        setIsUploadOpen(true);
      }
    },
    noClick: true,
    noKeyboard: true,
  });

  const handleCloseUpload = () => {
    setIsUploadOpen(false);
    setDroppedFile(null);
  };

  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [activeTab, setActiveTab] = useState(0);

  return (
    <Box {...getRootProps()} sx={{ position: 'relative', minHeight: '80vh', outline: 'none' }}>
      <input {...getInputProps()} />

      <Backdrop
        open={isDragActive}
        sx={{
          zIndex: 9999,
          color: '#fff',
          flexDirection: 'column',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
        }}
      >
        <CloudUpload sx={{ fontSize: 80, mb: 2 }} />
        <Typography variant="h4" fontWeight="bold">
          Solte o arquivo aqui
        </Typography>
        <Typography variant="h6">
          para fazer upload em {currentCategoryId ? 'nesta pasta' : 'na raiz'}
        </Typography>
      </Backdrop>


      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 9 }}>
          <RepositoryBreadcrumbs
            currentCategoryId={currentCategoryId}
            onCategoryChange={onCategoryChange}
            categories={allCategories}
          />

          <RepositoryToolbar
            searchTerm={searchTerm}
            onSearchChange={onSearchChange}
            onUploadClick={() => setIsUploadOpen(true)}
            onCreateCategoryClick={() => setIsCreateCategoryOpen(true)}
            canManage={canManage}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />

          <RepositoryTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
            canModerate={canManage}
            pendingCount={0}
          />

          <RepositoryContent
            currentCategoryId={currentCategoryId}
            onCategoryClick={onCategoryChange}
            categories={categories}
            files={files}
            canManage={canManage}
            onMoveFile={(fileId, categoryId) => move({ fileId, categoryId })}
            onFileAction={(file, action) => {
              if (action === 'rename')
                setRenameModal({ open: true, type: 'file', id: file.id, name: file.originalName });
              if (action === 'delete') setDeleteModal({ open: true, type: 'file', id: file.id });
              if (action === 'move') setMoveModal({ open: true, fileId: file.id });
              if (action === 'restrict') restrict(file.id);
            }}
            onCategoryAction={(category, action) => {
              if (action === 'rename')
                setRenameModal({ open: true, type: 'cat', id: category.id, name: category.name });
              if (action === 'delete') setDeleteModal({ open: true, type: 'cat', id: category.id });
            }}
            viewMode={viewMode}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <RepositoryStats stats={totalResume} isLoading={isLoading} />
        </Grid>
      </Grid>

      <RenameModal
        open={renameModal.open}
        onClose={() => setRenameModal((prev) => ({ ...prev, open: false }))}
        title={renameModal.type === 'cat' ? 'Renomear Pasta' : 'Renomear Arquivo'}
        initialName={renameModal.name}
        isLoading={isRenaming}
        onConfirm={(newName) => {
          rename(
            { id: renameModal.id, name: newName, type: renameModal.type },
            { onSuccess: () => setRenameModal((prev) => ({ ...prev, open: false })) },
          );
        }}
      />

      <MoveFileModal
        categories={allCategories}
        currentCategoryId={currentCategoryId}
        open={moveModal.open}
        onClose={() => setMoveModal((prev) => ({ ...prev, open: false }))}
        onConfirm={(categoryId) =>
          move(
            { fileId: moveModal.fileId, categoryId },
            { onSuccess: () => setMoveModal((prev) => ({ ...prev, open: false })) },
          )
        }
        isLoading={isMoving}
      />

      <CreateCategoryModal
        open={isCreateCategoryOpen}
        onClose={() => setIsCreateCategoryOpen(false)}
        spaceId={spaceId}
      />

      <UploadFileModal
        open={isUploadOpen}
        onClose={handleCloseUpload}
        spaceId={spaceId}
        currentCategoryId={currentCategoryId}
        categories={allCategories}
        preSelectedFile={droppedFile}
      />

      <ConfirmDialog
        open={deleteModal.open}
        onClose={() => setDeleteModal((prev) => ({ ...prev, open: false }))}
        title={deleteModal.type === 'cat' ? 'Excluir Pasta?' : 'Excluir Arquivo?'}
        description={
          deleteModal.type === 'cat'
            ? 'Isso excluirá a pasta. Os arquivos dentro dela voltarão para a raiz.'
            : 'Tem certeza que deseja excluir este arquivo permanentemente?'
        }
        confirmText="Excluir"
        variant="danger"
        onConfirm={() =>
          remove(
            { id: deleteModal.id, type: deleteModal.type },
            { onSuccess: () => setDeleteModal((prev) => ({ ...prev, open: false })) },
          )
        }
        isLoading={isDeleting}
      />
    </Box>
  );
}
