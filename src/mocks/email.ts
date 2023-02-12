import { rest } from 'msw';

const baseURL = 'http://localhost:3000';

const emailHandlers = [
  rest.post(`${baseURL}/v1/email/contactUs`, async (req, res, ctx) => {
    // This is an example of the request body:
    // const { email, message } = await req.json();

    return res(ctx.status(200), ctx.json({ emailSucceeded: true }));
  }),
];

export default emailHandlers;
