import { apiSlice } from "../apiSlice";

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    registerUser: builder.mutation({
      query: (data) => ({
        url: "session/signup",
        method: "POST",
        body: data,
      }),
    }),
    login: builder.mutation({
      query: (data) => ({
        url: "session/login",
        method: "POST",
        body: data,
      }),
    }),
  }),
});
export const { useRegisterUserMutation, useLoginMutation } = authApi;
