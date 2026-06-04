import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const cartApi = createApi({
    reducerPath: "cartApi",
    baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com" }),
    endpoints: (builder) => ({
        addToCart: builder.mutation({
            query: ({ userId, productId }) => ({
                url: "/carts/add",
                method: "POST",
                body: {
                    userId,
                    products: [{ id: productId, quantity: 1 }],
                },
            }),
        }),
    }),
});

export const { useAddToCartMutation } = cartApi;