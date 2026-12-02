import { configureStore } from "@reduxjs/toolkit";
import catalog from "./catalogSlice";
import cart, { saveCart } from "./cartSlice";

export const store = configureStore({ reducer: { catalog, cart } });

let previousItems = store.getState().cart.items;

store.subscribe(() => {
  const items = store.getState().cart.items;
  if (items !== previousItems) {
    saveCart(items);
    previousItems = items;
  }
});
