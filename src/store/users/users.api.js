import axios from "axios";

const usersApi = {
  submitUser: async (payload) => {
    try {
      const response = await axios.post(`/v1/users/submitUser`, payload);
      return response.data;
    } catch (err) {
      console.error(err);
      return err;
    }
  },
};

export default usersApi;
