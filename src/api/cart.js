import client, { unwrap } from './client';

export const cartApi = {
  get: () => unwrap(client.get('/cart')),
  add: (productId, quantity = 1) => unwrap(client.post('/cart/items', { productId, quantity })),
  update: (productId, quantity) => unwrap(client.put(`/cart/items/${productId}`, { quantity })),
  remove: (productId) => unwrap(client.delete(`/cart/items/${productId}`)),
};
