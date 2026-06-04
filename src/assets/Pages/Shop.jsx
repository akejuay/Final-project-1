import React, { useState } from 'react'
import { useGetProductsByCategoryQuery } from '../features/products/ProductApi'
import { useDispatch } from 'react-redux'
import { addToCart } from '../features/products/cart/cartSlice'

const categories = ['smartphones', 'laptops', 'fragrances', 'skincare', 'groceries']

export default function Shop() {
    const [selectedCategory, setSelectedCategory] = useState('smartphones')
    const { data, isLoading } = useGetProductsByCategoryQuery(selectedCategory)
    const dispatch = useDispatch()

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Shop by Category</h2>

            <div className="flex gap-4 mb-6">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2 rounded ${cat === selectedCategory ? 'bg-gray-800 text-white' : 'bg-gray-200'}`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {isLoading ? (
                <p>Loading...</p>
            ) : (
                <div className="grid grid-cols-4 gap-6">
                    {data?.products?.map((p) => (
                        <div key={p.id} className="border p-4 rounded shadow">
                            <img src={p.thumbnail} alt={p.title} className="w-full object-cover rounded" />
                            <h3 className="font-semibold mt-2">{p.title}</h3>
                            <p>${p.price}</p>
                            <button
                                onClick={() => dispatch(addToCart(p))}
                                className="mt-2 bg-gray-800 text-white px-3 py-1 rounded"
                            >
                                Add to Cart
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
