import { rest } from 'msw';
import { v4 as uuidv4 } from 'uuid';

const userHandlers = [
  rest.post(`http://localhost:3000/v1/user/:id/login`, (req, res, ctx) => {
    // TODO BE: Uses Vue 3 Google Sign In's decodecredentials https://vue3-google-signin.syetalabs.io/helpers/account.html#decodecredential
    return res(
      ctx.status(200),
      ctx.json({
        uuid: uuidv4(),
      }),
    );
  }),
];

export default userHandlers;
