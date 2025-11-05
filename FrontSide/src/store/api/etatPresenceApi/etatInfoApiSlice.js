import { apiSlice } from "../apiSlice";
import { TokenItem } from "@/store/TokenItem";

export const getEtatInfoApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getEtatInfo: builder.query({
      query: () => ({
        url: "RH/EtatDePresance/getAllEtatDePresance",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    getEtatInfoByMatricule: builder.mutation({
      query: (matricule) => ({
        url: `RH/EtatDePresance/getEtatDePresanceByMatricule?Matricule=${matricule}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    getEtatInfoById: builder.mutation({
      query: (idEt) => ({
        url: `RH/EtatDePresance/getEtatDePresanceById?idEDP=${idEt}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    updateEtatById: builder.mutation({
      query: ({ idEt, data }) => ({
        url: `RH/EtatDePresance/UpdateEtatDePresance?idEDP=${idEt}`,
        method: "PATCH",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    addEtatByMatricule: builder.mutation({
      query: (data) => ({
        url: `RH/EtatDePresance/addEtatDePresance`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    deleteEtat: builder.mutation({
      query: ({ idEt }) => ({
        url: `/RH/EtatDePresance/DeleteEtatDePresance?idEDP=${idEt}`,
        method: "DELETE",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    getEtatDePresanceByFilterDate: builder.query({
      query: ({ startDate, endDate }) => {
        let url = `RH/EtatDePresance/getEtatDePresanceByFilterDate?startDate=${startDate}&endDate=${endDate}`;
        return {
          url: url,
          method: "GET",
          headers: { Authorization: `Bearer ${TokenItem()}` },
        };
      },
    }),

    addCsvFileEtat: builder.mutation({
      query: ({ data }) => ({
        url: `RH/EtatDePresance/importEtatPresanceCSV`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),
  }),
});
export const {
  useGetEtatInfoQuery,
  useGetEtatInfoByMatriculeMutation,
  useGetEtatInfoByIdMutation,
  useUpdateEtatByIdMutation,
  useAddEtatByMatriculeMutation,
  useDeleteEtatMutation,
  useAddCsvFileEtatMutation,
  useGetEtatDePresanceByFilterDateQuery,
} = getEtatInfoApi;
