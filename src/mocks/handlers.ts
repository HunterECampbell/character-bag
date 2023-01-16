import { rest, setupWorker } from 'msw';

import userHandlers from '@/mocks/user';

const baseURL = 'http://localhost:3000/api';

export const handlers = [
  // Handles a GET /user request
  rest.get(`${baseURL}/user`, (req, res, ctx) => {
    return res(ctx.status(200));
  }),
  ...userHandlers,
];

export const worker = setupWorker(...handlers);
