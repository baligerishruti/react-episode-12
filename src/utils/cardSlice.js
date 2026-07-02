const { createSlice } = require("@reduxjs/toolkit");

const cardSlice = createSlice({
  name: "card", 
  initialState: {
    // Add your initial state here
    items: []
  },
  reducers: {
    // Add your reducers here
    addItem: (state, action) => {
      // Logic to add a card
      state.items.push(action.payload);
    },
    removeItem: (state, action) => {
      // Logic to clear all cards
      state.items.pop();
    },
    clearCart: (state, action) => {
      // Logic to clear the entire cart
      state.items = [];
      state.items.length = 0;
    }
  }
});

export const {addItem, removeItem, clearCart} = cardSlice.actions;

export  default  cardSlice.reducer;