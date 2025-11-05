import { apiSlice } from "../apiSlice";
import { TokenItem } from "@/store/TokenItem";

export const getPlanificationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPlanification: builder.query({
      query: () => ({
        url: "/RH/Planification/getPlanification",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    getPlanificationById: builder.mutation({
      query: (planification) => ({
        url: `/RH/Planification/getPlanificationById?id_plan=${planification}`,
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    updatePlanificationById: builder.mutation({
      query: ({ planification, data }) => ({
        url: `/RH/Planification/updatePlanification?id_plan=${planification}`,
        method: "PATCH",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: { ...data },
      }),
    }),

    addPlanification: builder.mutation({
      query: ({ data }) => ({
        url: "/RH/Planification/addPlanification",
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: { ...data },
      }),
    }),

    deletePlanificationById: builder.mutation({
      query: ({ planification }) => ({
        url: `/RH/Planification/deletePlanificationById?id_plan=${planification}`,
        method: "DELETE",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),
  }),
});
export const {
  useGetPlanificationQuery,
  useGetPlanificationByIdMutation,
  useUpdatePlanificationByIdMutation,
  useAddPlanificationMutation,
  useDeletePlanificationByIdMutation,
} = getPlanificationApi;
