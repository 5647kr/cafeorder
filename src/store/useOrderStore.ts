import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface UseOrderStore {
  order: Order;
  handleOrder: (name: string, value: string) => void;
  handleRemoveMenu: (id: number) => void;
  handleIncreaseAmount: (id: number) => void;
  handleDecreaseAmount: (id: number) => void;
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

      handleRemoveMenu: (id) => {
        set((state) => ({
          order: {
            ...state.order,
            orderMenu: state.order.orderMenu.filter((menu) => menu.id !== id),
          },
        }));
      },

      handleIncreaseAmount: (id) => {
        set((state) => ({
          order: {
            ...state.order,
            orderMenu: state.order.orderMenu.map((menu) =>
              menu.id === id ? { ...menu, amount: menu.amount + 1 } : menu,
            ),
          },
        }));
      },

      handleDecreaseAmount: (id) => {
        set((state) => ({
          order: {
            ...state.order,
            orderMenu: state.order.orderMenu.map((menu) =>
              menu.id === id ? { ...menu, amount: menu.amount - 1 } : menu,
            ),
          },
        }));
      },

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
