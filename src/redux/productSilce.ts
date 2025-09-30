import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Item {
  id: string;
  name: string;
  price: number;
  description: string;
  imgUrl: string;
}

const initialState: Item[] = [];

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<Item>) => {
      state.push(action.payload);
    },
    deleteItem: (state, action: { payload: string }) => {
  const index = state.findIndex(item => item.id === action.payload);
  if (index !== -1) {
    state.splice(index, 1);
  }
}

  },
});

export const { addItem,deleteItem } = productSlice.actions;
export default productSlice.reducer;
