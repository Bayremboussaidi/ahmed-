import { apiSlice } from "./apiSlice";

export const kpiApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllKpi: builder.query({
      query: () => ({
        url: "/RH/KPI/api/kpi",
        method: "GET",
      }),
    }),
    getKpiByMatricule: builder.query({
      query: (matricule) => ({
        url: `/RH/KPI/api/kpi/${matricule}`,
        method: "GET",
      }),
    }),
    saveKpi: builder.mutation({
      query: (data) => ({
        url: "/RH/KPI/api/kpi",
        method: "POST",
        body: data,
        headers: { 'Content-Type': 'application/json' },
      }),
    }),
  }),
});

export const {
  useGetAllKpiQuery,
  useGetKpiByMatriculeQuery,
  useSaveKpiMutation,
} = kpiApi; 