import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface UseOrderStore {
  order: Order;
  handleOrder: (name: string, value: string) => void;
  handleOrderMenu: (value: OrderMenu) => void;
  orderClear: () => void;
}

const useOrderStore = create<UseOrderStore>()(
  persist(
    (set) => ({
      order: {
        orderType: "",
        orderMenu: [],
        totalPrice: 0,
        orderId: "",
      },

      handleOrder: (name, value) => {
        set((state) => ({
          order: { ...state.order, [name]: value },
        }));
      },

      handleOrderMenu: (value) =>
        set((state) => ({
          order: {
            ...state.order,
            orderMenu: [...state.order.orderMenu, value],
          },
        })),

      orderClear: () =>
        set({
          order: {
            orderType: "",
            orderMenu: [],
            totalPrice: 0,
            orderId: "",
          },
        }),
    }),
    {
      name: "cafeorder_cart",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export default useOrderStore;
