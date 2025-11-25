// features/productsSlice.ts

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: {
    rate: number;
    count: number;
  };
}

interface ProductsState {
  list:Product [];
  loading: boolean;
  error: string | null;
}

const initialState: ProductsState = {
  list: [],
  loading: false,
  error: null,
}

// Получение всех товаров
export const fetchProducts = createAsyncThunk<Product[]>(
  "products/fetchProducts",
  async () => {
    const res = await fetch("https://fakestoreapi.com/products");
     if (!res.ok) {
      throw new Error(`Failed to fetch products, error: ${res.status}`);
    }
    return await res.json();
  }
);

// Удаление товара
export const deleteProduct = createAsyncThunk<number, number>(
  'products/deleteProduct',
  async (productId: number) => {
    const response = await fetch(
      `https://fakestoreapi.com/products/${productId}`,
      {
        method: 'DELETE',
      }
    );
    if (!response.ok) {
      throw new Error(`Failed to delete products, error: ${response.status}`);
    }
    return productId;
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

    // Обработка fetch
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.list= action.payload;
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to fetch product";
      })

      // Обработка удаления
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.list = state.list.filter(product => product.id !== action.payload);
      })
      .addCase(deleteProduct.rejected, (state) => {
        state.error = "Failed to delete product";
      });
  },
});

export const selectProducts = (state: RootState) => state.products.list;
export const selectLoading = (state: RootState) => state.products.loading;

export default productsSlice.reducer;