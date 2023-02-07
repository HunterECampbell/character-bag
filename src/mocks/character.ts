import { rest } from 'msw';
import { allCharactersMock, characterMock } from './allCharacters';

const characterHandlers = [
  rest.delete('http://localhost:3000/v1/character/:characterUUID', async (req, res, ctx) => {
    // This is an example of the request body:
    // const { userUUID, characterUUID } = await req.json();

    return res(ctx.status(204));
  }),

  rest.get('http://localhost:3000/v1/characters', async (req, res, ctx) => {
    // This is an example of the request body:
    // const { userUUID } = await req.json();

    return res(ctx.status(200), ctx.json(allCharactersMock));
  }),
  rest.get('http://localhost:3000/v1/character/:characterUUID', async (req, res, ctx) => {
    // This is an example of the request body:
    // const { userUUID } = await req.json();

    return res(ctx.status(200), ctx.json(characterMock(req.params.characterUUID as string)));
  }),

  rest.post('http://localhost:3000/v1/characters/reorder', async (req, res, ctx) => {
    // This is an example of the request body:
    // const { userUUID, abbreviatedCharacters = [{ characterUUID, ordinal }] } = await req.json();

    return res(ctx.status(200));
  }),
  rest.post('http://localhost:3000/v1/character/:characterUUID', async (req, res, ctx) => {
    // This is an example of the request body:
    // const { userUUID, character } = await req.json();

    return res(ctx.status(200));
  }),
  rest.post('http://localhost:3000/v1/character/new', async (req, res, ctx) => {
    // This is an example of the request body:
    // const { userUUID, characterUUID } = await req.json();

    return res(ctx.status(201));
  }),
];

export default characterHandlers;
