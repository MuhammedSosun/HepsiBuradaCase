import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchProducts } from "../../service/productService";
import {
  getProductsFromStorage,
  saveProductsToStorage,
} from "../../service/productStorageService";

import { mockProducts } from "../../mock/products";

const initialState = {
  products: [],
  filteredProduct: [],
  selectedProduct: null,
  currentPage: 1,
  sortBy: "",
  selectedBrand: [],
  selectedColor: [],
  searchTerm: "",
  loading: false,
  error: null,
};
export const loadProducts = createAsyncThunk(
  "products/loadProducts",
  async (_, thunkAPI) => {
    const localProducts = getProductsFromStorage();

    if (localProducts) {
      thunkAPI.dispatch(setProducts(localProducts));
    }

    try {
      const apiProducts = await fetchProducts();

      const combinedProducts = [...mockProducts, ...apiProducts];

      saveProductsToStorage(combinedProducts);

      return combinedProducts;
    } catch (error) {
      console.error("API hatası:", error);

      if (localProducts) {
        return localProducts;
      }

      saveProductsToStorage(mockProducts);
      return mockProducts;
    }
  },
);
export const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setSortOrder: (state, action) => {
      state.sortBy = action.payload;
      state.currentPage = 1;
    },
    setSelectedBrand: (state, action) => {
      const brand = action.payload;
      if (state.selectedBrand.includes(brand)) {
        state.selectedBrand = state.selectedBrand.filter(
          (item) => item !== brand,
        );
      } else {
        state.selectedBrand.push(brand);
      }
      state.currentPage = 1;
    },
    setSelectedColor: (state, action) => {
      const color = action.payload;
      if (state.selectedColor.includes(color)) {
        state.selectedColor = state.selectedColor.filter(
          (item) => item !== color,
        );
      } else {
        state.selectedColor.push(color);
      }
      state.currentPage = 1;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      state.currentPage = 1;
    },
    setSelectedProduct: (state, action) => {
      state.selectedProduct =
        state.products.find((product) => product.id === action.payload) || null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(loadProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })

      .addCase(loadProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Ürünler yüklenirken hata oluştu";
      });
  },
});

export const {
  setSelectedBrand,
  setSelectedColor,
  setProducts,
  setCurrentPage,
  setSortOrder,
  setSearchTerm,
  setSelectedProduct,
} = productSlice.actions;

export default productSlice.reducer;
