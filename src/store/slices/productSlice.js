import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

// 取得所有產品
export const getAllProducts = createAsyncThunk(
  "product/getAllProducts",
  async (_, thunkAPI) => {
    try {
      const res = await axios.get(`${API_BASE}/api/${API_PATH}/products/all`);
      return res.data.products;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "取得產品失敗",
      );
    }
  },
);

export const getProducts = createAsyncThunk(
  "product/getProducts",
  async (_, thunkAPI) => {
    try {
      const res = await axios.get(`${API_BASE}/api/${API_PATH}/products`);
      return res.data.products;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "取得產品失敗",
      );
    }
  },
);

// 取得單一產品
export const getProductById = createAsyncThunk(
  "product/getProductById",
  async ({ productId }, thunkAPI) => {
    try {
      const res = await axios.get(
        `${API_BASE}/api/${API_PATH}/product/${productId}`,
      );
      return res.data.product;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "取得產品失敗",
      );
    }
  },
);

const initialState = {
  list: {
    data: [],
    status: "idle", // 載入產品：idle | loading | succeeded | failed
  },
  detail: {
    data: null,
    status: "idle",
  },
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // 載入所有產品
      .addCase(getAllProducts.pending, (state) => {
        state.list.status = "loading";
      })
      .addCase(getAllProducts.fulfilled, (state, action) => {
        state.list.status = "succeeded";
        state.list.data = action.payload;
      })
      .addCase(getAllProducts.rejected, (state) => {
        state.list.status = "failed";
      })

      // 載入單一產品
      .addCase(getProductById.pending, (state) => {
        state.detail.status = "loading";
      })
      .addCase(getProductById.fulfilled, (state, action) => {
        ((state.detail.status = "succeeded"),
          (state.detail.data = action.payload));
      })
      .addCase(getProductById.rejected, (state) => {
        state.detail.status = "failed";
      });
  },
});

export default productSlice.reducer;
