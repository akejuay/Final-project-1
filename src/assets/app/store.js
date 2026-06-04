import { configureStore } from '@reduxjs/toolkit'
import { productsApi } from '../features/products/ProductApi'
import cartReducer from '../features/products/cart/cartSlice'

export const store = configureStore({
    reducer: {
        [productsApi.reducerPath]: productsApi.reducer,
        cart: cartReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(productsApi.middleware),
})