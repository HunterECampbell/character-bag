import { setupServer } from 'msw/node';

import characterHandlers from './character';
import userHandlers from '@/mocks/user';

export const handlers = [...characterHandlers, ...userHandlers];

export const server = setupServer(...characterHandlers, ...handlers);
