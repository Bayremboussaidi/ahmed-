import { apiSlice } from "../apiSlice";
import { TokenItem } from "@/store/TokenItem";

export const getDemandeInfoApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getDemandeInfo: builder.query({
      query: () => ({
        url: "RH/Demande/getAllDemandes",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    getDemandeInfoByMatricule: builder.mutation({
      query: (matricule) => ({
        url: `RH/Demande/getDemandesByMatricule?Matricule=${matricule}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    getDemandeInfoById: builder.mutation({
      query: (idDem) => ({
        url: `RH/Demande/getDemandesById?idDemande=${idDem}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    updateDemandeById: builder.mutation({
      query: ({ idDem, data }) => ({
        url: `RH/Demande/updateDemandeStatus?idDemande=${idDem}`,
        method: "PUT",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    addDemandeByMatricule: builder.mutation({
      query: (data) => ({
        url: `RH/Demande/addDemande`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    deleteDemande: builder.mutation({
      query: ({ idDem }) => ({
        url: `/RH/Demande/deleteDemande?idDemande=${idDem}`,
        method: "DELETE",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    // downloadJustifPDF: builder.mutation({
    //   query: (matricule) => ({
    //     url: `RH/Demande/downloadFileJustifPDF?Matricule=${matricule}`,
    //     method: "GET",
    //     headers: { Authorization: `Bearer ${TokenItem()}` },
    //   }),
    // }),

    // addFileJustif: builder.mutation({
    //   query: ({ matricule, data }) => ({
    //     url: `RH/Demande/uploadFileJustifPDF?Matricule=${matricule}`,
    //     method: "POST",
    //     headers: { Authorization: `Bearer ${TokenItem()}` },
    //     body: data,
    //   }),
    // }),

    addFileJustif: builder.mutation({
      query: ({ matricule, dateJourEtat, data }) => {
        // const currentDate = new Date().toISOString().split("T")[0]; // Get the current date in YYYY-MM-DD format

        return {
          url: `RH/Demande/uploadFileJustifPDF?Matricule=${matricule}&DateJourEtat=${dateJourEtat}`,
          method: "POST",
          headers: { Authorization: `Bearer ${TokenItem()}` },
          body: data,
        };
      },
    }),

    downloadJustifPDF: builder.mutation({
      query: ({ matricule, dateJourEtat }) => {
        // const currentDate = new Date().toISOString().split("T")[0]; // Get the current date in YYYY-MM-DD format

        return {
          url: `RH/Demande/downloadFileJustifPDF?Matricule=${matricule}&DateJourEtat=${dateJourEtat}`,
          method: "GET",
          headers: { Authorization: `Bearer ${TokenItem()}` },
        };
      },
    }),
  }),
});
export const {
  useGetDemandeInfoQuery,
  useGetDemandeInfoByMatriculeMutation,
  useGetDemandeInfoByIdMutation,
  useUpdateDemandeByIdMutation,
  useAddDemandeByMatriculeMutation,
  useDeleteDemandeMutation,
  useAddFileJustifMutation,
  useDownloadJustifPDFMutation,
} = getDemandeInfoApi;
