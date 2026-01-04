export const MOCK_CATEGORIES = [
  {
    id: '1',
    name: 'Material de Apoio',
    itemCount: 15,
    updatedAt: '2024-01-10',
    uploader: 'Prof. João Silva',
  },
  {
    id: '2',
    name: 'Provas Antigas',
    itemCount: 8,
    updatedAt: '2024-01-05',
    uploader: 'Monitor Carlos',
  },
];

export const MOCK_FILES = [
  {
    id: '1',
    name: 'Slides Aula 01',
    size: '2.4 MB',
    type: 'PPTX',
    updatedAt: '2024-01-15',
    uploader: 'Prof. João Silva',
    mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    categoryId: '1',
  },
  {
    id: '2',
    name: 'Lista de Exercícios 01',
    size: '856 KB',
    type: 'PDF',
    updatedAt: '2024-01-14',
    uploader: 'Prof. João Silva',
    mimeType: 'application/pdf',
    categoryId: '1',
  },
  {
    id: '3',
    name: 'Vídeo Explicativo - Derivadas',
    size: '45.2 MB',
    type: 'VIDEO',
    updatedAt: '2024-01-12',
    uploader: 'Monitor Carlos',
    mimeType: 'video/mp4',
    categoryId: null,
  },
  {
    id: '4',
    name: 'Resolução Prova 2023',
    size: '1.2 MB',
    type: 'PDF',
    updatedAt: '2024-01-08',
    uploader: 'Prof. João Silva',
    mimeType: 'application/pdf',
    categoryId: '2',
  },
];
