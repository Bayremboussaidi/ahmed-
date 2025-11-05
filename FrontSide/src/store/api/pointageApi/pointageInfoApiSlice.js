import { apiSlice } from "../apiSlice";
import { TokenItem } from "@/store/TokenItem";

export const getPointageInfoApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPointageInfo: builder.query({
      query: () => ({
        url: "RH/Pointage/getAllPointageRetard",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    addCsvFile: builder.mutation({
      query: ({ data }) => ({
        url: `RH/Pointage/importCSVPointageRetard`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    getPointageInfoByMatricule: builder.mutation({
      query: ({ matricule, datejour }) => ({
        url: `RH/Pointage/getPointageRetardByMatricule?Matricule=${matricule}&DateJour=${datejour}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    updatePointageInfoByMatricule: builder.mutation({
      query: ({ matricule, datejour, data }) => ({
        url: `RH/Pointage/UpdateRetard?Matricule=${matricule}&DateJour=${datejour}`,
        method: "PATCH",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: { ...data },
      }),
    }),

    getPointageNormalInfo: builder.query({
      query: () => ({
        url: "RH/Pointage/getAllPointageNormal",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    getPointageHeureByMatricule: builder.mutation({
      query: ({ matricule, datejour }) => ({
        url: `RH/Pointage/getPointageNormalByMatricule?Matricule=${matricule}&DateJour=${datejour}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    updatePointageHeureByMatricule: builder.mutation({
      query: ({ matricule, datejour, data }) => ({
        url: `RH/Pointage/UpdateNormal?Matricule=${matricule}&DateJour=${datejour}`,
        method: "PATCH",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: { ...data },
      }),
    }),

    deletePointageHeureByMatricule: builder.mutation({
      query: ({ matricule, datejour }) => ({
        url: `RH/Pointage/DeleteNormal?Matricule=${matricule}&DateJour=${datejour}`,
        method: "DELETE",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    addCsvFileNormal: builder.mutation({
      query: ({ data }) => ({
        url: `RH/Pointage/importCSVPointageNormal`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    getPointageInfoByDate: builder.mutation({
      query: ({ matricule, datestart, dateend }) => {
        let url = `RH/Pointage/getTotalHeuresByMatriculeDSDE?`;

        if (matricule && datestart && dateend) {
          url += `Matricule=${matricule}&DateStart=${datestart}&DateEnd=${dateend}`;
        } else if (matricule) {
          url += `Matricule=${matricule}`;
        }

        return {
          url: url,
          method: "GET",
          headers: { Authorization: `Bearer ${TokenItem()}` },
        };
      },
    }),

    getPointageRetardByDateRange: builder.query({
      query: ({ startDate, endDate }) => {
        let url = `RH/Pointage/getPointageRetardByDateRange?startDate=${startDate}&endDate=${endDate}`;
        return {
          url: url,
          method: "GET",
          headers: { Authorization: `Bearer ${TokenItem()}` },
        };
      },
    }),

    // New endpoint for getting pointage filtered by dates
    getPointageFilterDates: builder.query({
      query: ({ startDate, endDate }) => {
        let url = `RH/Pointage/getPointageFilterDates?startDate=${startDate}&endDate=${endDate}`;
        return {
          url: url,
          method: "GET",
          headers: { Authorization: `Bearer ${TokenItem()}` },
        };
      },
    }),

    

    getAllPointageInfoByDate: builder.mutation({
      query: ({ datestart, dateend }) => {
        let url = `RH/Pointage/getTotalHeuresByDSDE`;

        if (datestart && dateend) {
          url += `?DateStart=${datestart}&DateEnd=${dateend}`;
        }

        return {
          url: url,
          method: "GET",
          headers: { Authorization: `Bearer ${TokenItem()}` },
        };
      },
    }),


    deletePointageRetardByMatricule: builder.mutation({
      query: ({ matricule, datejour }) => ({
        url: `RH/Pointage/DeleteRetard?Matricule=${matricule}&DateJour=${datejour}`,
        method: "DELETE",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),
  }),
});

export const {
  useGetPointageInfoQuery,
  useGetPointageNormalInfoQuery,
  useGetPointageHeureByMatriculeMutation,
  useUpdatePointageHeureByMatriculeMutation,
  useDeletePointageHeureByMatriculeMutation,
  useAddCsvFileMutation,
  useAddCsvFileNormalMutation,
  useGetPointageInfoByMatriculeMutation,
  useUpdatePointageInfoByMatriculeMutation,
  useGetPointageInfoByDateMutation,
  useGetAllPointageInfoByDateMutation,
  useGetPointageRetardByDateRangeQuery,
  useGetPointageFilterDatesQuery,
  useDeletePointageRetardByMatriculeMutation,
  
} = getPointageInfoApi;
