import { rest } from 'msw';

const userHandlers = [
  rest.post('http://localhost:3000/v1/user/login', (req, res, ctx) => {
    // TODO BE: Uses Vue 3 Google Sign In's decodecredentials https://vue3-google-signin.syetalabs.io/helpers/account.html#decodecredential
    return res(
      ctx.status(200),
      ctx.json({
        email: 'hcnureth@gmail.com',
        given_name: 'Hunter',
        id: '117207510400411623240',
        picture:
          'https://lh3.googleusercontent.com/a/AEdFTp4dwsX3kaeNylRlCyyfVn0MQRmQr_W_dprNfvD5DQ=s96-c',
      }),
    );
  }),
];

export default userHandlers;
