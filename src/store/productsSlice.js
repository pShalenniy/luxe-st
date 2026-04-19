import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchAllProducts, fetchProductById, fetchProductsByCategory } from '../api/productsApi'

export const loadProducts = createAsyncThunk('products/loadAll', async () => {
  return await fetchAllProducts()
})

export const loadProduct = createAsyncThunk('products/loadOne', async (id) => {
  return await fetchProductById(id)
})

export const loadByCategory = createAsyncThunk(
  'products/loadByCategory',
  async (category) => {
    return await fetchProductsByCategory(category)
  }
)

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    all: [],
    selected: null,
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    activeCategory: 'all',
  },
  reducers: {
    setCategory(state, action) {
      state.activeCategory = action.payload
    },
    clearSelected(state) {
      state.selected = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Load all
      .addCase(loadProducts.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(loadProducts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.all = action.payload
      })
      .addCase(loadProducts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      // Load one
      .addCase(loadProduct.pending, (state) => {
        state.status = 'loading'
        state.selected = null
      })
      .addCase(loadProduct.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.selected = action.payload
      })
      .addCase(loadProduct.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      // Load by category
      .addCase(loadByCategory.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(loadByCategory.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.all = action.payload
      })
      .addCase(loadByCategory.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  },
})

export const { setCategory, clearSelected } = productsSlice.actions

export const selectAllProducts = (state) => state.products.all
export const selectProduct = (state) => state.products.selected
export const selectProductsStatus = (state) => state.products.status
export const selectActiveCategory = (state) => state.products.activeCategory

export default productsSlice.reducer
