import client, { unwrap } from './client';

export const authApi = {
  register: (body) => unwrap(client.post('/auth/register', body)),
  login: (body) => unwrap(client.post('/auth/login', body)),
  verify: (body) => unwrap(client.post('/auth/verify', body)),
  resend: (body) => unwrap(client.post('/auth/resend-verification', body)),
  forgot: (body) => unwrap(client.post('/auth/forgot-password', body)),
  reset: (body) => unwrap(client.post('/auth/reset-password', body)),
  me: () => unwrap(client.get('/users/me')),
  logout: () => unwrap(client.post('/auth/logout')),
};
