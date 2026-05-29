import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { Iproduct } from "../types";

interface productStore {
    select: string;
    search: string;
    products: Iproduct[];
    count: number;
    offset: number;
    setProducts: (data: Iproduct[] | undefined) => void;
    setCount: (data: number | undefined) => void;
    setOffset: (data: number) => void;
    setSelect: (data: string) => void;
    setSearch: (data: string) => void;
}

export const productStore = create<productStore>()(devtools(
    (set) => ({
        select: '',
        search: '',
        products: [],
        count: 0,
        offset: 0,
        setProducts: (data) => set({ products: data ?? [] }),
        setCount: (data) => set({ count: data ?? 0 }),
        setOffset: (data) => set({ offset: data }),
        setSelect: (data) => set({ select: data }),
        setSearch: (data) => set({ search: data }),
    })
));