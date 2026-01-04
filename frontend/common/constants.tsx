import {
  EventResponseDtoEventTypeEnum,
  EventResponseDtoMyParticipationStatusEnum,
  UserWithSpaceRoleDtoSpaceRoleEnum as SpaceRoleEnum,
  UserResponseDtoUserRoleEnum,
} from '@/lib/generated-api';

export const statusMap = {
  [EventResponseDtoMyParticipationStatusEnum.Confirmed]: {
    label: 'Confirmado',
    color: 'success' as const,
  },
  [EventResponseDtoMyParticipationStatusEnum.Maybe]: {
    label: 'Talvez',
    color: 'warning' as const,
  },
  [EventResponseDtoMyParticipationStatusEnum.Declined]: {
    label: 'Recusado',
    color: 'error' as const,
  },
};

export const eventTypesMap = {
  [EventResponseDtoEventTypeEnum.Online]: {
    label: 'Online',
  },
  [EventResponseDtoEventTypeEnum.InPerson]: {
    label: 'Presencial',
  },
};

export const userRolesMap = {
  [UserResponseDtoUserRoleEnum.Admin]: {
    label: 'Administrador',
  },
  [UserResponseDtoUserRoleEnum.Student]: {
    label: 'Aluno',
  },
  [UserResponseDtoUserRoleEnum.Professor]: {
    label: 'Professor',
  },
};

export const spaceRolesMap = {
  [SpaceRoleEnum.Participant]: {
    label: 'Membro',
  },
  [SpaceRoleEnum.Moderator]: {
    label: 'Moderador',
  },
  [SpaceRoleEnum.Owner]: {
    label: 'Criador do Espaço',
  },
};
