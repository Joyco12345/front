import { createSlice } from "@reduxjs/toolkit";

const cartKey = "garden-shop-cart";

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(cartKey));
    if (Array.isArray(saved)) {
      return saved.filter((item) => Number.isInteger(item?.id) && Number.isInteger(item.quantity) && item.quantity > 0);
    }
  } catch {
    return [];
  }
  return [];
}

export function saveCart(items) {
  try {
    localStorage.setItem(cartKey, JSON.stringify(items));
  } catch {
    return;
  }
}

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: readCart() },
  reducers: {
    addItem(state, { payload }) {
      const { id, quantity = 1 } = payload;
      const item = state.items.find((entry) => entry.id === id);
      if (item) {
        item.quantity += quantity;
      } else {
        state.items.push({ id, quantity });
      }
    },
    changeQuantity(state, { payload }) {
      const item = state.items.find((entry) => entry.id === payload.id);
      if (item && payload.quantity >= 1) {
        item.quantity = payload.quantity;
      }
    },
    removeItem(state, { payload }) {
      state.items = state.items.filter((item) => item.id !== payload);
    },
    removeOrderedItems(state, { payload }) {
      for (const ordered of payload) {
        const item = state.items.find((entry) => entry.id === ordered.id);
        if (item) item.quantity -= ordered.quantity;
      }
      state.items = state.items.filter((item) => item.quantity > 0);
    },
  },
});

export const { addItem, changeQuantity, removeItem, removeOrderedItems } = cartSlice.actions;
export default cartSlice.reducer;
