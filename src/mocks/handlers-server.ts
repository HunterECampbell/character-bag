import { setupServer } from 'msw/node';

import characterHandlers from './character';
import emailHandlers from '@/mocks/email';
import userHandlers from '@/mocks/user';

export const handlers = [...characterHandlers, ...emailHandlers, ...userHandlers];

export const server = setupServer(...characterHandlers, ...handlers);
