import { apiSlice } from "../apiSlice";
import { TokenItem } from "@/store/TokenItem";

export const getBlogsInfoApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getBlogInfo: builder.query({
      query: () => ({
        url: "RH/Blog/getAllBlogs",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    getBlogInfoById: builder.mutation({
      query: (idBl) => ({
        url: `RH/Blog/getBlogById?idBlog=${idBl}`,
        method: "GET",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),

    addBlog: builder.mutation({
      query: (data) => ({
        url: `RH/Blog/addBlog`,
        method: "POST",
        headers: { Authorization: `Bearer ${TokenItem()}` },
        body: data,
      }),
    }),

    deleteBlog: builder.mutation({
      query: ({ idBl }) => ({
        url: `/RH/Blog/deleteBlog?idBlog=${idBl}`,
        method: "DELETE",
        headers: { Authorization: `Bearer ${TokenItem()}` },
      }),
    }),
  }),
});
export const {
  useGetBlogInfoQuery,
  useGetBlogInfoByIdMutation,
  useDeleteBlogMutation,
  useAddBlogMutation,
} = getBlogsInfoApi;
