import { useQuery } from "@tanstack/react-query";
import { api } from "./api";

export interface Product {
    id: number;
    title: string;
    description: string;
    price: number;
    rating: number;
    image: string;
    quantity: number;
}

interface ProductsResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: Product[];
}

export const useGetProductsQuery = (select: string, search: string, offset: number) => {
    return useQuery({
        queryKey: ["products", select, search, offset],
        queryFn: () => api.get<ProductsResponse>(
            `/products?ordering=${select}&search=${search}&limit=6&offset=${offset}`
        ),
        staleTime: 1000 * 60 * 5,
    });
};