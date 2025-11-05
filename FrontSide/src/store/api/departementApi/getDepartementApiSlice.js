import { apiSlice } from "../apiSlice";
import { TokenItem } from "@/store/TokenItem";

export const getDepartementApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getDepartement: builder.query({
      query: () => ({
        url: "/RH/Departement/getDepartement",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    getDepartementById: builder.mutation({
      query: (departement) => ({
        url: `/RH/Departement/getDepartementById?id_dep=${departement}`,
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    updateDepartementById: builder.mutation({
      query: ({ departement, data }) => ({
        url: `/RH/Departement/updateDepartement?id_dep=${departement}`,
        method: "PATCH",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: { ...data },
      }),
    }),

    addDepartement: builder.mutation({
      query: ({ data }) => ({
        url: "/RH/Departement/addDepartement",
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: { ...data },
      }),
    }),

    deleteDepartementById: builder.mutation({
      query: ({ departement }) => ({
        url: `/RH/Departement/deleteDepartementById?id_dep=${departement}`,
        method: "DELETE",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),
  }),
});
export const {
  useGetDepartementQuery,
  useGetDepartementByIdMutation,
  useUpdateDepartementByIdMutation,
  useAddDepartementMutation,
  useDeleteDepartementByIdMutation,
} = getDepartementApi;
