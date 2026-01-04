'use client';

import { Box, Container } from '@mui/material';
import { useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import { ResourceResponseDtoStatusEnum } from '@/lib/generated-api';
import { useDebounce } from '@/hooks/use-debounce';
import { useRepository } from '@/features/repository/hooks/use-repository';
import { RepositoryHeader } from '@/features/repository/components/RepositoryHeader';
import { RepositoryTabs } from '@/features/repository/components/RepositoryTabs';
import { RepositoryMainView } from '@/features/repository/components/RepositoryMainView';
import { RepositoryModerationView } from '@/features/repository/components/RepositoryModerationView';
import { useSpacePermissions } from '@/hooks/use-space-permission';
import { useRepositoryMutations } from '@/features/repository/hooks/use-repository-mutations';

export default function RepositoryPage() {
  const params = useParams();
  const spaceId = params.id as string;

  const { canManage } = useSpacePermissions(spaceId);
  const { approve, remove, isApproving, isDeleting } = useRepositoryMutations(spaceId);

  const [activeTab, setActiveTab] = useState(0);
  const [currentCategoryId, setCurrentCategoryId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);

  const currentStatus =
    activeTab === 0
      ? ResourceResponseDtoStatusEnum.Approved
      : ResourceResponseDtoStatusEnum.Pending;

  const { resourcesData, categories, isLoading, pendingCount } = useRepository({
    spaceId,
    currentCategoryId: activeTab === 0 ? currentCategoryId : null,
    search: debouncedSearch,
    status: currentStatus,
  });

  const filteredCategories = useMemo(() => {
    if (currentCategoryId) return [];
    if (!searchTerm) return categories;
    return categories.filter((c) => c.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [categories, currentCategoryId, searchTerm]);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.paper', pb: 4 }}>
      <RepositoryHeader />

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <RepositoryTabs
          activeTab={activeTab}
          onTabChange={(v) => {
            setActiveTab(v);
            setCurrentCategoryId(null);
          }}
          canModerate={canManage}
          pendingCount={pendingCount}
        />

        {activeTab === 0 && (
          <RepositoryMainView
            spaceId={spaceId}
            currentCategoryId={currentCategoryId}
            onCategoryChange={(id) => setCurrentCategoryId(id === '' ? null : id)}
            categories={filteredCategories}
            allCategories={categories}
            files={resourcesData?.resources || []}
            canManage={canManage}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            isLoading={isLoading}
            totalResume={resourcesData?.totalResume}
          />
        )}

        {activeTab === 1 && canManage && (
          <RepositoryModerationView
            isLoading={isLoading}
            resources={resourcesData?.resources || []}
            onApprove={(id) => approve(id)}
            onReject={(id) => remove({ id, type: 'file' })}
            isProcessing={isApproving || isDeleting}
          />
        )}
      </Container>
    </Box>
  );
}
