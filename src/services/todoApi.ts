import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";

export type Todo = {
  id: string;
  title: string;
  completed: boolean;
};

export const todoApi = createApi({
  reducerPath: "todoApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://686e9d7291e85fac429e708d.mockapi.io/",
  }),
  tagTypes: ["Task"],
  endpoints: (build) => ({
    getTasks: build.query<Todo[], void>({
      query: () => "/tasks",
      providesTags: ["Task"],
    }),

    addTask: build.mutation<Todo, Partial<Todo>>({
      query: (newTask) => ({
        url: "/tasks",
        method: "POST",
        body: newTask,
      }),
      invalidatesTags: ["Task"],
    }),

    updateTask: build.mutation<Todo, Partial<Todo> & { id: string }>({
      query: ({ id, ...patch }) => ({
        url: `tasks/${id}`,
        method: "PUT",
        body: patch,
      }),
      invalidatesTags: ["Task"],
    }),

    deleteTask: build.mutation<Todo, string>({
      query: (id) => ({
        url: `/tasks/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Task"],
    }),
  }),
});

export const {
  useGetTasksQuery,
  useAddTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} = todoApi;
