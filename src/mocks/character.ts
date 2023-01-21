import { rest } from 'msw';
import { allCharactersMock } from './allCharacters';

const characterHandlers = [
  rest.post('http://localhost:3000/v1/characters', async (req, res, ctx) => {
    // This is an example of the request body:
    // const { userUUID } = await req.json();

    return res(ctx.status(200), ctx.json(allCharactersMock));
  }),
  rest.post(`http://localhost:3000/v1/character/new`, async (req, res, ctx) => {
    // This is an example of the request body:
    // const { userUUID, characterUUID } = await req.json();

    return res(ctx.status(201));
  }),
];

export default characterHandlers;
