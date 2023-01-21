import { rest } from 'msw';

const characterHandlers = [
  rest.post(`http://localhost:3000/v1/character/new`, async (req, res, ctx) => {
    // This is an example of the request body:
    // const { uuid } = await req.json();
    // uuid is the User's UUID

    return res(ctx.status(201));
  }),
];

export default characterHandlers;
