import { apiSlice } from "../apiSlice";
import { TokenItem } from "@/store/TokenItem";

export const getBankInfoApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getBankInfo: builder.query({
      query: () => ({
        url: "RH/InfoBank/getAllInfoBank",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),
    getBankInfoByMatricule: builder.mutation({
      query: (matricule) => ({
        url: `RH/InfoBank/getInfoBankByMatricule?Matricule=${matricule}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),
    updateBankInfoByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/InfoBank/updateInfoBank?Matricule=${matricule}`,
        method: "PATCH",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: { ...data },
      }),
    }),

    deleteBank: builder.mutation({
      query: ({ matricule }) => ({
        url: `/RH/InfoBank/deleteInfoBankByMatricule?Matricule=${matricule}`,
        method: "DELETE",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),
  }),
});
export const {
  useGetBankInfoQuery,
  useGetBankInfoByMatriculeMutation,
  useUpdateBankInfoByMatriculeMutation,
  useDeleteBankMutation,
} = getBankInfoApi;
