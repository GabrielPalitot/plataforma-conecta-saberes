export const paths = {
  home: '/',
  login: '/login',
  register: '/register',
  forgot_password: '/forgot-password',
  reset_password: '/reset-password',
  confirm_email: '/confirm-email',
  profile: '/profile',
  events: {
    list: '/events',
    details: (eventId: string) => `/events/details/${eventId}`,
    edit: (eventId: string) => `/events/details/${eventId}/edit`,
  },

  dashboard: '/dashboard',

  spaces: {
    list: '/spaces',
    create: '/spaces/create',
    mine: '/spaces/my-spaces',
    members: (spaceId: string) => `/spaces/details/${spaceId}/members`,
    details: (spaceId: string) => `/spaces/details/${spaceId}`,
    edit: (spaceId: string) => `/spaces/details/${spaceId}/edit`,
  },

  admin: {
    panel: '/admin',
  },
} as const;
