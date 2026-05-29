
import { useMutation, useQuery } from "@tanstack/react-query";
import type { ILogin, IRegister } from "../types";
import { api } from "./api";

export const useRegisterMutation = () => {
  return useMutation({
    mutationFn: (data: IRegister) => api.post("/auth/register", data),
  });
};

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: (data: ILogin) => api.post("/auth/login", data),
    onSuccess: ({ data }) => {
      const day = 1000 * 60 * 60 * 24;
      const expires = new Date(Date.now() + 30 * day).toUTCString();
      document.cookie = `access=${encodeURIComponent(data.access)}; path=/; expires=${expires}`;
      document.cookie = `refresh=${encodeURIComponent(data.refresh)}; path=/; expires=${expires}`;
    },
  });
};

export const useGetUser = () => {
    return useQuery({
        queryKey: ['user'],
        queryFn: () => api.get('/auth/users/profile'),
        staleTime: 1000 * 60 * 5, 
    });
};

// export const useGetUser = () => {
//   return useQuery({
//     queryKey: ["user"],
//     queryFn: () => api.get("/auth/users/profile"),
//   });
// };
