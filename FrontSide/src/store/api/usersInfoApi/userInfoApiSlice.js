import { apiSlice } from "../apiSlice";
import { TokenItem } from "@/store/TokenItem";

export const getUserInfoApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getUserInfo: builder.query({
      query: () => ({
        url: "RH/Employee/getAllEmployee",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),
    getUserInfoByMatricule: builder.mutation({
      query: (matricule) => ({
        url: `RH/Employee/getEmployeeByMatricule?Matricule=${matricule}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),
    updateUserInfoByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Employee/updateEmployee?Matricule=${matricule}`,
        method: "PATCH",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    updatePersoInfoByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Employee/updateEmployeeInfoPerso?Matricule=${matricule}`,
        method: "PATCH",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    updateImageProfilByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Employee/updateImageProfil?Matricule=${matricule}`,
        method: "PATCH",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    addUserInfoByMatricule: builder.mutation({
      query: (data) => ({
        url: `RH/Employee/addEmployee`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    deleteUser: builder.mutation({
      query: ({ employee }) => ({
        url: `RH/Employee/deleteEmployeeById?Matricule=${employee}`,
        method: "DELETE",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    getPoste: builder.query({
      query: () => ({
        url: "RH/Poste/getPoste",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    getProfileInfo: builder.mutation({
      query: (matricule) => ({
        url: `RH/Employee/getEmployeeByMatricule?Matricule=${matricule}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    getPosteInfo: builder.query({
      query: () => ({
        url: `RH/Employee/getEmployeesByPoste`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    getDepartementInfo: builder.query({
      query: () => ({
        url: `RH/Employee/getEmployeesByDepartement`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),
    getStatusInfo: builder.query({
      query: () => ({
        url: `RH/Employee/getEmployeesByStatus`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),
    

    updateAffectationByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Employee/updateEmployeeAFFECT?Matricule=${matricule}`,
        method: "PATCH",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    updateHistoriquePosteByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Employee/updateEmployeeInfoPoste?Matricule=${matricule}`,
        method: "PATCH",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),
  }),
});
export const {
  useGetUserInfoQuery,
  useGetUserInfoByMatriculeMutation,
  useUpdateUserInfoByMatriculeMutation,
  useUpdatePersoInfoByMatriculeMutation,
  useUpdateImageProfilByMatriculeMutation,
  useAddUserInfoByMatriculeMutation,
  useDeleteUserMutation,
  useGetPosteQuery,
  useGetProfileInfoMutation,
  useGetPosteInfoQuery,
  useGetDepartementInfoQuery,
  useGetStatusInfoQuery,
  useUpdateAffectationByMatriculeMutation,
  useUpdateHistoriquePosteByMatriculeMutation,
} = getUserInfoApi;
