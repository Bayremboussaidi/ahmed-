import { apiSlice } from "../apiSlice";
import { TokenItem } from "@/store/TokenItem";

export const getReclamationInfoApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getReclamationInfo: builder.query({
      query: () => ({
        url: "RH/Reclamation/getAllReclammations",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    // getReclamationInfoByMatricule: builder.mutation({
    //   query: (matricule) => ({
    //     url: `RH/Reclamation/getReclammationsByMatricule?Matricule=${matricule}`,
    //     method: "GET",
    //     headers: { Authorization: `Bearer ${TokenItem()}` },
    //   }),
    // }),

    getReclamationInfoByMatricule: builder.mutation({
      query: (matricule) => ({
        url: `RH/Reclamation/getReclammationsByMatricule?Matricule=${matricule}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    addReclamationByMatricule: builder.mutation({
      query: (data) => ({
        url: `RH/Reclamation/addReclamation`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    deleteReclamation: builder.mutation({
      query: ({ idRec }) => ({
        url: `/RH/Reclamation/deleteReclamation?idReclamation=${idRec}`,
        method: "DELETE",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),
  }),
});
export const {
  useGetReclamationInfoQuery,
  useGetReclamationInfoByMatriculeMutation,
  useAddReclamationByMatriculeMutation,
  useDeleteReclamationMutation,
} = getReclamationInfoApi;
