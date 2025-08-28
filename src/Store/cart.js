import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

export let useCartStore = create(
  persist(
    immer((set) => ({
      cart: [],
      totalPrice: 0,

      addToCart: (product) =>
        set((state) => {
          let index = state.cart.findIndex((p) => p.id === product.id);
          if (index === -1) {
            state.cart.push({
              ...product,
              quantity: 1,
              tprice: product.discountedPrice,
            });
          } else {
            state.cart[index].quantity += 1;
            state.cart[index].tprice =
              state.cart[index].quantity * state.cart[index].discountedPrice;
          }
          state.totalPrice = state.cart.reduce((prev, curr) => prev + curr.tprice, 0);
          console.log("after add cart:",state.cart,"total: ",state.totalPrice);
        }),


      

      increaseQuantity: (id) =>
        set((state) => {
          let index = state.cart.findIndex((p) => p.id === id);
          if (index !== -1) {
            state.cart[index].quantity += 1;
            state.cart[index].tprice =
              state.cart[index].quantity * state.cart[index].discountedPrice;
          }
          state.totalPrice = state.cart.reduce((prev, curr) => prev + curr.tprice, 0);
        }),

      decreaseQuantity: (id) =>
        set((state) => {
          let index = state.cart.findIndex((p) => p.id === id);
          if (index !== -1) {
            if (state.cart[index].quantity > 1) {
              state.cart[index].quantity -= 1;
              state.cart[index].tprice =
                state.cart[index].quantity * state.cart[index].discountedPrice;
            } else {
              state.cart.splice(index, 1);
            }
          }
          state.totalPrice = state.cart.reduce((prev, curr) => prev + curr.tprice, 0);
        }),

      removeCart: (id) =>
        set((state) => {
          state.cart = state.cart.filter((p) => p.id !== id);
          state.totalPrice = state.cart.reduce((prev, curr) => prev + curr.tprice, 0);
        }),

      clearCart: () =>
        set((state) => {
          sessionStorage.clear();
          state.cart = [];
          state.totalPrice = 0;
        }),
    })),
    {
      name: "cart",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
// import { create } from "zustand";
// import { createJSONStorage, persist } from "zustand/middleware";
// import { immer } from "zustand/middleware/immer";

// export let useCartStore = create(
//   persist(
//     immer((set) => ({
//       cart: [],
//       totalPrice: 0,

//       addToCart: (product) =>
//         set((state) => {
//           let index = state.cart.findIndex((p) => p.id === product.id);
//           if (index === -1) {
//             state.cart.push({
//               ...product,
//               quantity: 1,
//               tprice: product.discounted_Price,
//             });
//           } else {
//             state.cart[index].quantity += 1;
//             state.cart[index].tprice =
//               state.cart[index].quantity * state.cart[index].discounted_Price;
//           }
//           state.totalPrice = state.cart.reduce((prev, curr) => prev + curr.tprice, 0);
//         }),

//       increaseQuantity: (id) =>
//         set((state) => {
//           let index = state.cart.findIndex((p) => p.id === id);
//           if (index !== -1) {
//             state.cart[index].quantity += 1;
//             state.cart[index].tprice =
//               state.cart[index].quantity * state.cart[index].discounted_Price;
//           }
//           state.totalPrice = state.cart.reduce((prev, curr) => prev + curr.tprice, 0);
//         }),

//       decreaseQuantity: (id) =>
//         set((state) => {
//           let index = state.cart.findIndex((p) => p.id === id);
//           if (index !== -1) {
//             if (state.cart[index].quantity > 1) {
//               state.cart[index].quantity -= 1;
//               state.cart[index].tprice =
//                 state.cart[index].quantity * state.cart[index].discounted_Price;
//             } else {
//               state.cart.splice(index, 1);
//             }
//           }
//           state.totalPrice = state.cart.reduce((prev, curr) => prev + curr.tprice, 0);
//         }),

//       removeCart: (id) =>
//         set((state) => {
//           state.cart = state.cart.filter((p) => p.id !== id);
//           state.totalPrice = state.cart.reduce((prev, curr) => prev + curr.tprice, 0);
//         }),

//       clearCart: () =>
//         set((state) => {
//           sessionStorage.clear();
//           state.cart = [];
//           state.totalPrice = 0;
//         }),
//     })),
//     {
//       name: "cart",
//       storage: createJSONStorage(() => sessionStorage),
//     }
//   )
// );