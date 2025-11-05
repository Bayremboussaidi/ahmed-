import { apiSlice } from "../apiSlice";
import { TokenItem } from "@/store/TokenItem";

export const dashboardApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardStatics: builder.query({
      query: () => ({
        url: "/RH/Dashboard",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),
  }),
});
export const { useGetDashboardStaticsQuery } = dashboardApiSlice;
