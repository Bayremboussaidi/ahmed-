import { apiSlice } from "../apiSlice";
import { TokenItem } from "@/store/TokenItem";

export const getContratInfoApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getContratInfo: builder.query({
      query: () => ({
        url: "RH/Contrat/getAllContrat",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    getContratInfoByMatricule: builder.mutation({
      query: (matricule) => ({
        url: `RH/Contrat/getInfoContratByMatricule?Matricule=${matricule}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),
    updateContratInfoByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Contrat/?Matricule=${matricule}`,
        method: "PATCH",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: { ...data },
      }),
    }),
    addCIVPContratByMatricule: builder.mutation({
      query: (matricule) => ({
        url: `RH/Contrat/CIVPcontratPDFDynamicSaveFolder?Matricule=${matricule}`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        // body: data,
      }),
    }),

    addCDIContratByMatricule: builder.mutation({
      query: (matricule) => ({
        url: `RH/Contrat/CDIcontratPDFDynamicSaveFolder?Matricule=${matricule}`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        // body: data,
      }),
    }),

    addCDDContratByMatricule: builder.mutation({
      query: (matricule) => ({
        url: `RH/Contrat/CDDcontratPDFDynamicSaveFolder?Matricule=${matricule}`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        // body: data,
      }),
    }),

    addNonDeclareByMatricule: builder.mutation({
      query: (matricule) => ({
        url: `RH/Contrat/NoDeclarecontratPDFDynamicSaveFolder?Matricule=${matricule}`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        // body: data,
      }),
    }),

    downloadContractPDF: builder.mutation({
      query: (matricule) => ({
        url: `RH/Contrat/downloadPDF?Matricule=${matricule}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    downloadContract1PDF: builder.mutation({
      query: (matricule) => ({
        url: `RH/Contrat/download1PDF?Matricule=${matricule}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    downloadContract2PDF: builder.mutation({
      query: (matricule) => ({
        url: `RH/Contrat/download2PDF?Matricule=${matricule}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    downloadFichePostePDF: builder.mutation({
      query: (matricule) => ({
        url: `RH/Contrat/downloadFichePostePDF?Matricule=${matricule}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    downloadContractCompPDF: builder.mutation({
      query: (matricule) => ({
        url: `RH/Contrat/downloadCompPDF?Matricule=${matricule}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    downloadContractComp1PDF: builder.mutation({
      query: (matricule) => ({
        url: `RH/Contrat/downloadComp1PDF?Matricule=${matricule}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    downloadContractComp2PDF: builder.mutation({
      query: (matricule) => ({
        url: `RH/Contrat/downloadComp2PDF?Matricule=${matricule}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    addFileContratByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Contrat/uploadFicheContratPDF?Matricule=${matricule}`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    addFileContrat1ByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Contrat/uploadFicheContrat1PDF?Matricule=${matricule}`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    addFileContrat2ByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Contrat/uploadFicheContrat2PDF?Matricule=${matricule}`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    addFileContratCompByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Contrat/uploadFicheContratCompPDF?Matricule=${matricule}`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    addFileContratComp1ByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Contrat/uploadFicheContratComp1PDF?Matricule=${matricule}`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    addFileContratComp2ByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Contrat/uploadFicheContratComp2PDF?Matricule=${matricule}`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    addFilePosteByMatricule: builder.mutation({
      query: ({ matricule, data }) => ({
        url: `RH/Contrat/uploadFichePostePDF?Matricule=${matricule}`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    getContratByTypeContratInfo: builder.query({
      query: () => ({
        url: `RH/Contrat/getContratByTypeContrat`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    getContratByStatusContratInfo: builder.query({
      query: () => ({
        url: `RH/Contrat/getContratByStatusContrat`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),
  }),
});
export const {
  useGetContratInfoQuery,
  useGetContratInfoByMatriculeMutation,
  useUpdateContratInfoByMatriculeMutation,
  useAddCIVPContratByMatriculeMutation,
  useAddCDIContratByMatriculeMutation,
  useAddCDDContratByMatriculeMutation,
  useAddNonDeclareByMatriculeMutation,
  useDownloadContractPDFMutation,
  useDownloadFichePostePDFMutation,
  useAddFileContratByMatriculeMutation,
  useAddFilePosteByMatriculeMutation,
  useAddFileContrat1ByMatriculeMutation,
  useAddFileContrat2ByMatriculeMutation,
  useDownloadContract1PDFMutation,
  useDownloadContract2PDFMutation,
  useAddFileContratComp1ByMatriculeMutation,
  useAddFileContratComp2ByMatriculeMutation,
  useAddFileContratCompByMatriculeMutation,
  useDownloadContractComp1PDFMutation,
  useDownloadContractCompPDFMutation,
  useDownloadContractComp2PDFMutation,
  useGetContratByTypeContratInfoQuery,
  useGetContratByStatusContratInfoQuery,
} = getContratInfoApi;
