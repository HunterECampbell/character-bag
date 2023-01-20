import { setupWorker } from 'msw';

import userHandlers from '@/mocks/user';

export const handlers = [...userHandlers];

export const worker = setupWorker(...handlers);
