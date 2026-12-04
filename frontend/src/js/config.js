const viteEnv = import.meta.env || {};
export const API_BASE_URL = viteEnv.VITE_API_BASE_URL || '/api';
export const TOKEN_KEY = 'peopleops_token';
export const USER_KEY = 'peopleops_user';
