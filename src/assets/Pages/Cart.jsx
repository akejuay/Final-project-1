import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromCart, clearCart } from '../features/products/cart/cartSlice'
import { Slider } from './Home'

export default function Cart() {
    const { items } = useSelector((state) => state.cart)
    const dispatch = useDispatch()

    if (items.length === 0) return <p className="text-center mt-10">Your cart is empty.</p>

    return (
        <div className="fixed h-full overflow-y-auto w-96 right-4 bg-black p-4">
            <div className='flex justify-between items-center'>
                <h2 className="text-2xl font-bold mb-4 text-white">Your Cart</h2>
                <button onClick={() => dispatch(clearCart())} className=" bg-black text-white px-4 py-2 rounded">Clear Cart</button>
            </div>
            {items.map((item) => (
                <div key={item.id} className="flex justify-between fixed border-b py-3">
                    <div className="flex items-center gap-4 fixed text-white">
                        <img src={item.thumbnail} alt={item.title} className="w-20 h-20 rounded" />
                        <div>
                            <p>{item.title}</p>
                            <p>${item.price} × {item.quantity}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => dispatch(removeFromCart(item.id))}
                        className="hover:underline"
                    >
                        Remove
                    </button>
                </div>
            ))}
        </div>
    )
}
