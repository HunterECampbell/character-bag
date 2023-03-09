import { rest } from 'msw';
import { ThemeOptions } from '@/types';
import { v4 as uuidv4 } from 'uuid';

const baseURL = 'http://localhost:3000';

const userHandlers = [
  rest.get(`${baseURL}/v1/user/login`, async (req, res, ctx) => {
    // This is an example of the request body:
    // const { userID } = await req.json();

    return res(
      ctx.status(200),
      ctx.json({
        uuid: uuidv4(),
        theme: ThemeOptions.Emerald,
        hasAcceptedPrivacyPolicy: false,
        hasAcceptedTermsAndConditions: false,
      }),
    );
  }),

  rest.put(`${baseURL}/v1/user/:userUUID/acceptPrivacyPolicy`, async (req, res, ctx) => {
    return res(ctx.status(200));
  }),
  rest.put(`${baseURL}/v1/user/:userUUID/acceptTermsAndConditions`, async (req, res, ctx) => {
    return res(ctx.status(200));
  }),
];

export default userHandlers;
