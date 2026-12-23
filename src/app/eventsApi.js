import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { build } from "vite";
const API_KEY = "ShakedDvir"

export const eventsApi = createApi({
    reducerPath: 'eventsApi',
    baseQuery: fetchBaseQuery({
  baseUrl: "https://adi-teacher-api.onrender.com",
  prepareHeaders: (headers) => {
    headers.set("x-api-key", API_KEY);
    return headers;
  },
}),

tagTypes: ["Events"],
endpoints: (builder) => ({
    getEvents: builder.query({
        query: () => ({
            url: "/events",
            method: "GET",
        }),
        providesTags: ["Events"],
    }),
    addEvent: builder.mutation({
        query: (newEvent) => ({
            url: "/events",
            method: "POST",
            body: newEvent,
        }),
        invalidatesTags: ["Events"],
    }),
}),
});

export const { useGetEventsQuery, useAddEventMutation } = eventsApi;