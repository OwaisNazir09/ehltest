import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_APIURL,
    credentials: "include",
    prepareHeaders: (headers) => {
  headers.set("client", import.meta.env.VITE_CLIENT || "");
  return headers;
},
  }),
  endpoints: () => ({}),
});

export default baseApi;
