import { apiSlice } from "../apiSlice";
import { TokenItem } from "@/store/TokenItem";

export const getDocumentInfoApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    addFileCinByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Document/uploadFileCinPDF?Matricule=${matricule}`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    downloadCinPDF: builder.mutation({
      query: (matricule) => ({
        url: `RH/Document/downloadFileCinPDF?Matricule=${matricule}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    addFileDiplomeByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Document/uploadFileDiplomePDF?Matricule=${matricule}`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    addFileExtraitNaissByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Document/uploadFileExNaiPDF?Matricule=${matricule}`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    addFileRibByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Document/uploadFileRibPDF?Matricule=${matricule}`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    addFilePaieByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Document/uploadFilePaiePDF?Matricule=${matricule}`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    addFileAttDeTraByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Document/uploadFileAttDeTraPDF?Matricule=${matricule}`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

  }),
});
export const {
  useAddFileCinByMatriculeMutation,
  useDownloadCinPDFMutation,
  useAddFileDiplomeByMatriculeMutation,
  useAddFileExtraitNaissByMatriculeMutation,
  useAddFileRibByMatriculeMutation,
  useAddFilePaieByMatriculeMutation,
  useAddFileAttDeTraByMatriculeMutation,
} = getDocumentInfoApi;
