import { setupWorker } from 'msw';

import characterHandlers from '@/mocks/character';
import emailHandlers from '@/mocks/email';
import userHandlers from '@/mocks/user';

export const handlers = [...characterHandlers, ...emailHandlers, ...userHandlers];

export const worker = setupWorker(...handlers);
