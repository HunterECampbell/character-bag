import { rest } from 'msw';
import { ThemeOptions } from '@/types';
import { v4 as uuidv4 } from 'uuid';

// TODO: Try baseURL const

const userHandlers = [
  rest.get(`http://localhost:3000/v1/user/login`, async (req, res, ctx) => {
    // This is an example of the request body:
    // const { id } = await req.json();

    return res(
      ctx.status(200),
      ctx.json({
        uuid: uuidv4(),
        theme: ThemeOptions.Emerald,
        hasAcceptedTermsAndConditions: false,
        hasAgreedToDataCollectionAndStorage: false,
      }),
    );
  }),

  rest.post(
    'http://localhost:3000/v1/user/:userUUID/acceptTermsAndConditions',
    async (req, res, ctx) => {
      return res(ctx.status(200));
    },
  ),
  rest.post(
    'http://localhost:3000/v1/user/:userUUID/agreeToDataCollectionAndStorage',
    async (req, res, ctx) => {
      return res(ctx.status(200));
    },
  ),
];

export default userHandlers;
