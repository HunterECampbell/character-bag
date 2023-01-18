import { setupServer } from 'msw/node';

import userHandlers from '@/mocks/user';

export const handlers = [...userHandlers];

export const server = setupServer(...handlers);
