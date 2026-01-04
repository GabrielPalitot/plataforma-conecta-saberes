import {
  Configuration,
  AuthApi,
  UsersApi,
  CollaborationSpacesApi,
  DashboardApi,
  CoursesApi,
  DisciplinesApi,
  EventsApi,
  EventParticipationsApi,
  SpaceMembersApi,
  ResourcesApi,
  CommentsApi,
} from '../lib/generated-api';
import axios from 'axios';
import { getToken } from './auth';

const axiosInstance = axios.create();

axiosInstance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

const config = new Configuration({
  basePath: process.env.NEXT_PUBLIC_API_URL,
});

if (!config.basePath) {
  throw new Error(
    'The API base URL is not defined. Please set NEXT_PUBLIC_API_URL in your environment variables.',
  );
}

export const authApi = new AuthApi(config, undefined, axiosInstance);
export const usersApi = new UsersApi(config, undefined, axiosInstance);
export const coursesApi = new CoursesApi(config, undefined, axiosInstance);
export const disciplinesApi = new DisciplinesApi(config, undefined, axiosInstance);
export const collaborationSpacesApi = new CollaborationSpacesApi(config, undefined, axiosInstance);
export const dashboardApi = new DashboardApi(config, undefined, axiosInstance);
export const eventsApi = new EventsApi(config, undefined, axiosInstance);
export const eventParticipationsApi = new EventParticipationsApi(config, undefined, axiosInstance);
export const spaceMembersApi = new SpaceMembersApi(config, undefined, axiosInstance);
export const resourcesApi = new ResourcesApi(config, undefined, axiosInstance);
export const commentsApi = new CommentsApi(config, undefined, axiosInstance);
