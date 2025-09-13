import baseApi from "../services/baseapi";

const apiValues = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Slider Images
    getSlider: builder.query({
      query: (id) => ({
        url: `view-sliderimage`,
        method: "GET",
      }),
      // providesTags: ["UserProfile"],   
    }),
    // Our Services
    getServices: builder.query({
      query: (id) => ({
        url: `view-services`,
        method: "GET",
      }),
      // providesTags: ["UserProfile"],   
    }),
    // Our Service Details
    getServicesDetail: builder.query({
      query: (id) => ({
        url: `/viewbyid-service/${id}`,
        method: "GET",
      }),
    }),
    // Our Service Details
    getProjects: builder.query({
      query: (id) => ({
        url: `view-events`,
        method: "GET",
      }),
    }),
     // Our Project Details
    getProjectDetail: builder.query({
      query: (id) => ({
        url: `/view-event/${id}`,
        method: "GET",
      }),
    }),
     // Our Project Details
    getClients: builder.query({
      query: (id) => ({
        url: `/view-partner`,
        method: "GET",
      }),
    }),
     // Disclosure
    getcertificates: builder.query({
      query: (id) => ({
        url: `/view-disclosure`,
        method: "GET",
      }),
    }),
    // Password Management
    resetPassword: builder.mutation({
      query: ({ Phone }) => ({
        url: "user/resetpassword",
        method: "POST",
        body: { Phone },
      }),
    }),
  }),
});

export const {
 useGetSliderQuery,
 useGetServicesQuery,
 useGetServicesDetailQuery,
 useGetProjectsQuery,
 useGetProjectDetailQuery,
 useGetClientsQuery,
 useGetcertificatesQuery,
 useResetPasswordMutation,

} = apiValues;

export default apiValues;