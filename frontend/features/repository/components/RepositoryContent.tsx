'use client';

import { useState } from 'react';
import { Box, Grid, Typography } from '@mui/material';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  useSensor,
  useSensors,
  PointerSensor,
  TouchSensor,
  useDraggable,
  useDroppable,
  DragStartEvent,
} from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';

import { CategoryCard } from './CategoryCard';
import { FileCard } from './FileCard';
import { CategoryResponseDto, ResourceResponseDto } from '@/lib/generated-api';
import { BackToRootCard } from './BackToRootCard';
import { RepositoryListItem } from './RepositoryListItem';
import { RepositoryCategoryListItem } from './RepositoryCategoryListItem';

function DraggableFile({
  file,
  children,
}: {
  file: ResourceResponseDto;
  children: React.ReactNode;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `file-${file.id}`,
    data: { type: 'file', file },
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    zIndex: isDragging ? 999 : 'auto',
    opacity: isDragging ? 0.5 : 1,
    touchAction: 'none',
  };

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}>
      {children}
    </div>
  );
}

function DroppableRoot({
  children,
  onBackClick,
}: {
  children: (isOver: boolean) => React.ReactNode;
  onBackClick: () => void;
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: 'category-root',
    data: { type: 'category', categoryId: 'root' },
  });

  return (
    <div ref={setNodeRef} onClick={onBackClick}>
      {children(isOver)}
    </div>
  );
}

function DroppableCategory({
  category,
  children,
}: {
  category: CategoryResponseDto;
  children: React.ReactNode;
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: `category-${category.id}`,
    data: { type: 'category', categoryId: category.id },
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: isOver ? 'scale(1.02)' : 'scale(1)',
        boxShadow: isOver ? '0 0 0 2px #1976d2' : 'none',
        borderRadius: '8px',
        transition: 'all 0.2s ease',
      }}
    >
      {children}
    </div>
  );
}

interface RepositoryContentProps {
  currentCategoryId: string | null;
  onCategoryClick: (categoryId: string) => void;
  categories: CategoryResponseDto[];
  files: ResourceResponseDto[];
  canManage: boolean;
  onMoveFile: (fileId: string, categoryId: string) => void;
  onFileAction: (
    file: ResourceResponseDto,
    action: 'rename' | 'move' | 'delete' | 'restrict',
  ) => void;
  onCategoryAction: (category: CategoryResponseDto, action: 'rename' | 'delete') => void;
  viewMode: 'list' | 'grid';
}

export function RepositoryContent({
  currentCategoryId,
  onCategoryClick,
  categories,
  files,
  onFileAction,
  onCategoryAction,
  canManage,
  onMoveFile,
  viewMode,
}: RepositoryContentProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draggedFile, setDraggedFile] = useState<ResourceResponseDto | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250,
        tolerance: 5,
      },
    }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
    if (event.active.data.current) {
      setDraggedFile(event.active.data.current.file);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    setActiveId(null);
    setDraggedFile(null);

    if (!over) return;

    const isFile = String(active.id).startsWith('file-');
    const isCategory = String(over.id).startsWith('category-');

    if (isFile && isCategory) {
      const fileId = active.data.current?.file.id;
      const targetCategoryId = over.data.current?.categoryId;

      if (fileId && targetCategoryId) {
        onMoveFile(fileId, targetCategoryId);
      }
    }
  };

  const visibleCategories = currentCategoryId ? [] : categories;
  const visibleFiles = files;

  if (visibleCategories.length === 0 && visibleFiles.length === 0) {
    return (
      <Box py={8} textAlign="center">
        <Typography color="text.secondary">Esta pasta está vazia.</Typography>
      </Box>
    );
  }

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <Box>
        <Grid container spacing={2}>
          {currentCategoryId && (
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <DroppableRoot onBackClick={() => onCategoryClick('')}>
                {(isOver) => <BackToRootCard onClick={() => onCategoryClick('')} isOver={isOver} />}
              </DroppableRoot>
            </Grid>
          )}
          {visibleCategories.map((category) => (
            viewMode === 'grid' ? (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={category.id}>
                <DroppableCategory category={category}>
                  <CategoryCard
                    category={category}
                    onClick={() => onCategoryClick(category.id)}
                    onDelete={() => onCategoryAction(category, 'delete')}
                    onRename={() => onCategoryAction(category, 'rename')}
                  />
                </DroppableCategory>
              </Grid>
            ) : (
              <Grid size={{ xs: 12 }} key={category.id}>
                <DroppableCategory category={category}>
                  <RepositoryCategoryListItem
                    category={category}
                    onClick={() => onCategoryClick(category.id)}
                    onDelete={() => onCategoryAction(category, 'delete')}
                    onRename={() => onCategoryAction(category, 'rename')}
                  />
                </DroppableCategory>
              </Grid>
            )
          ))}

          {visibleFiles.map((file) => (
            viewMode === 'grid' ? (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={file.id}>
                <DraggableFile file={file}>
                  <FileCard
                    file={file}
                    onDelete={() => onFileAction(file, 'delete')}
                    onMove={() => onFileAction(file, 'move')}
                    onRestrict={() => onFileAction(file, 'restrict')}
                    onRename={() => onFileAction(file, 'rename')}
                    canManage={canManage}
                  />
                </DraggableFile>
              </Grid>
            ) : (
              <Grid size={{ xs: 12 }} key={file.id}>
                <DraggableFile file={file}>
                  <RepositoryListItem
                    file={file}
                    onDelete={() => onFileAction(file, 'delete')}
                    onMove={() => onFileAction(file, 'move')}
                    onRestrict={() => onFileAction(file, 'restrict')}
                    onRename={() => onFileAction(file, 'rename')}
                    canManage={canManage}
                  />
                </DraggableFile>
              </Grid>
            )
          ))}
        </Grid>


        <DragOverlay>
          {activeId && draggedFile ? (
            <Box sx={{ width: 300, opacity: 0.9 }}>
              <FileCard
                file={draggedFile}
                onDelete={() => onFileAction(draggedFile, 'delete')}
                onMove={() => onFileAction(draggedFile, 'move')}
                onRestrict={() => onFileAction(draggedFile, 'restrict')}
                onRename={() => onFileAction(draggedFile, 'rename')}
                canManage={canManage}
              />
            </Box>
          ) : null}
        </DragOverlay>
      </Box>
    </DndContext>
  );
}
