import { setupWorker } from 'msw';

import characterHandlers from '@/mocks/character';
import userHandlers from '@/mocks/user';

export const handlers = [...characterHandlers, ...userHandlers];

export const worker = setupWorker(...handlers);
