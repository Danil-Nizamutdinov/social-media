import { baseUrl } from "src/vars";
import { createApi } from "@reduxjs/toolkit/query/react";
import type { IUser } from "src/types/main";
import axiosBaseQuery from "./axiosBaseQuery";

interface UpdateNameARG {
  name: string;
  userId: number;
}

const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: axiosBaseQuery({ baseUrl }),
  endpoints: (build) => ({
    updateName: build.mutation<IUser, UpdateNameARG>({
      query: (data) => ({
        url: "user/name",
        method: "POST",
        data,
      }),
    }),
    updateAvatar: build.mutation<IUser, FormData>({
      query: (data) => ({
        url: "user/avatar",
        method: "POST",
        data,
      }),
    }),
  }),
});

export const { useUpdateNameMutation, useUpdateAvatarMutation } = userApi;

export default userApi;
