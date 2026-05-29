import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { Iproduct } from "../types";

interface IBasketStore{
    basket: Iproduct[],
    setBasket:(data:Iproduct[])=>void
}

export const BasketStore = create<IBasketStore>()(devtools(
    (set)=>({
        basket: [],
        setBasket: (data) => set({basket: data}),
    })
))


// import { create } from "zustand";
// import { devtools } from "zustand/middleware";
// import type { Iproduct } from "../types";

// interface IBasketStore {
//     basket: Iproduct[];
//     setBasket: (data: Iproduct[]) => void; 
//     removeFromBasket: (id: number) => void;
// }

// export const BasketStore = create<IBasketStore>()(devtools(
//     (set) => ({
//         basket: [],
//         setBasket: (data) => set({ basket: data }), 
//         removeFromBasket: (id) => set((state) => ({
//             basket: state.basket.filter(p => p.id !== id)
//         })),
//     })
// ));