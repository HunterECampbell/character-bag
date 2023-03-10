import { rest } from 'msw';
import { allCharactersMock, characterMock } from './allCharacters';

const baseURL = 'http://localhost:3000';

const characterHandlers = [
  rest.delete(`${baseURL}/v1/character/:characterUUID`, async (req, res, ctx) => {
    // This is an example of the request body:
    // const { userID, characterUUID } = await req.json();

    return res(ctx.status(204));
  }),

  rest.get(`${baseURL}/v1/characters`, async (req, res, ctx) => {
    // This is an example of the request body:
    // const { userID } = await req.json();

    return res(ctx.status(200), ctx.json(allCharactersMock));
  }),
  rest.get(`${baseURL}/v1/character/:characterUUID`, async (req, res, ctx) => {
    // This is an example of the request body:
    // const { userID } = await req.json();

    return res(ctx.status(200), ctx.json(characterMock(req.params.characterUUID as string)));
  }),

  rest.put(`${baseURL}/v1/characters/reorder`, async (req, res, ctx) => {
    // This is an example of the request body:
    // const { userID, abbreviatedCharacters = [{ characterUUID, ordinal }] } = await req.json();

    return res(ctx.status(200));
  }),
  rest.put(`${baseURL}/v1/character/:characterUUID`, async (req, res, ctx) => {
    // This is an example of the request body:
    // const { userID, character } = await req.json();

    return res(ctx.status(200));
  }),

  rest.post(`${baseURL}/v1/character/new`, async (req, res, ctx) => {
    // This is an example of the request body:
    // const { userID, characterUUID } = await req.json();

    return res(ctx.status(201));
  }),
];

export default characterHandlers;
