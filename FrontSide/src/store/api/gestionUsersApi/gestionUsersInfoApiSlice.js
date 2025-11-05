import { apiSlice } from "../apiSlice";
import { TokenItem } from "@/store/TokenItem";

export const getGestionUsersInfoSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getGestionUsersInfo: builder.query({
      query: () => ({
        url: "/session/getAllUsers",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),
    getGestionUsersInfoByMatricule: builder.mutation({
      query: (user) => ({
        url: `session/getAllUsersByMatricule?Matricule=${user}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),
    updateGestionUsersInfoByMatricule: builder.mutation({
      query: ({ user, data }) => ({
        url: `session/updateUsers?Matricule=${user}`,
        method: "PATCH",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: { user, ...data },
      }),
    }),
    addGestionUsersInfoByMatricule: builder.mutation({
      query: (data) => ({
        url: `session/signup`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    deleteUsers: builder.mutation({
      query: ({ user }) => ({
        url: `session/deleteUsers?matricule=${user}`,
        method: "DELETE",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    // getPoste: builder.query({
    //   query: () => ({
    //     url: "RH/Poste/getPoste",
    //     headers: { Authorization: `Bearer ${TokenItem()}` },
    //   }),
    // }),

    // getProfileInfo: builder.mutation({
    //   query: (matricule) => ({
    //     url: `RH/Employee/getEmployeeALLByMatricule?matricule=${matricule}`,
    //     method: "GET",
    //     headers: { Authorization: `Bearer ${TokenItem()}` },
    //   }),
    // }),
  }),
});
export const {
  useGetGestionUsersInfoQuery,
  useGetGestionUsersInfoByMatriculeMutation,
  useUpdateGestionUsersInfoByMatriculeMutation,
  useAddGestionUsersInfoByMatriculeMutation,
  useDeleteUsersMutation,
  //   useGetPosteQuery,
  //   useGetProfileInfoMutation,
} = getGestionUsersInfoSlice;
