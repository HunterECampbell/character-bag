import { rest, setupWorker } from 'msw';

const baseURL = 'http://localhost:8080/api';

export const handlers = [
  // Handles a GET /user request
  rest.get(`${baseURL}/user`, (req, res, ctx) => {
    return res(ctx.status(200));
  }),
];

export const worker = setupWorker(...handlers);
