import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useGetProductByIdQuery } from '../features/products/ProductApi'
import { useDispatch } from 'react-redux'
import { addToCart } from '../features/products/cart/cartSlice'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTentArrowTurnLeft } from '@fortawesome/free-solid-svg-icons'
import { Slider } from './Home'

export default function ProductDetails() {
    const [count, setCount] = useState(1)
    const [open, setOpen] = useState(false)
    useEffect(() => {
        const timer = setTimeout(() => {
            setOpen(false)
        }, 1500);
        return () => clearTimeout(timer)
    })
    function increaseCount() {
        setCount(count + 1)
    }
    function decreaseCount() {
        if (count > 1) {
            setCount(count - 1)
        }
    }
    const { id } = useParams()
    const dispatch = useDispatch()
    const { data: product, error, isLoading } = useGetProductByIdQuery(id)

    if (isLoading) return <p className="text-center mt-10">Loading product...</p>
    if (error) return <p className="text-center mt-10">Error fetching product</p>

    return (
        <>
            <div className="flex gap-24 max-w-7xl mx-auto items-center mb-24">
                <div className='w-1/2'>
                    <img src={product.images[0]} alt={product.title} className='h-[34rem]' />
                </div>
                <div className='w-1/2'>
                    <div className='grid grid-cols-3 mb-12'>
                        <div>
                            <p className='uppercase text-sm font-normal text-gray-500'>Brand</p>
                            <h3 className='text-base font-medium uppercase'>{product.brand}</h3>
                        </div>

                        <div>
                            <p className='uppercase text-sm font-normal text-gray-500'>category</p>
                            <h3 className='text-base font-medium uppercase'>{product.category}</h3>
                        </div>

                        <div>
                            <p className='uppercase text-sm font-normal text-gray-500'>rating</p>
                            <h3 className='text-base font-medium uppercase'>{product.rating}</h3>
                        </div>
                    </div>

                    <h2 className='uppercase mb-2 text-2xl font-bold'>{product.title}</h2>
                    <p className='text-gray-500 mb-12'>{product.description}</p>

                    <div className='flex gap-16 mb-12'>
                        <div>
                            <h4 className='text-gray-500 text-base'>Price (Tax included)</h4>
                            <h2 className='text-lg'>${product.price}</h2>
                        </div>
                        <div>
                            <p className='text-gray-500 text-base'>Discount Percentage</p>
                            <h2 className='text-lg'>{product.discountPercentage}%</h2>
                        </div>
                    </div>

                    <div>
                        <h4 className='text-gray-500 mb-2 text-base'>Stock:   <span className='text-lg text-black font-medium'>{product.stock}</span></h4>
                        <h4 className='text-gray-500 mb-2 text-base'>Minimum Order Quantity: <span className='text-black font-medium text-lg'> {product.minimumOrderQuantity}</span></h4>
                        <h4 className='text-gray-500 mb-2 text-base'>Shipping Information:  <span className='text-lg font-medium text-black'> {product.shippingInformation}</span></h4>
                        <h4 className='text-gray-500 mb-12 text-base'>Warranty Information:  <span className='text-lg font-medium text-black'>  {product.warrantyInformation}</span></h4>
                    </div>

                    <div className='flex items-center gap-8 mb-12'>
                        <div className='flex items-center'>
                            <button onClick={increaseCount} className='font-bold text-xl bg-black text-white px-4 py-2'>+</button>
                            <h1 className='font-medium text-lg px-4 py-2'>{count}</h1>
                            <button onClick={decreaseCount} className='font-bold text-xl bg-black text-white px-4 py-2'>-</button>
                        </div>
                        <div onClick={() => setOpen(true)}>
                            <button onClick={() => dispatch(addToCart(product))} className="bg-black text-white px-5 py-2.5 hover:bg-black/90 rounded cursor-pointer">Add to Cart</button>
                            {open && (
                                <div className='fixed top-10 left-5 px-8 py-2 bg-green-600'>
                                    <h2 className='uppercase text-sm text-white font-bold'>Cart Added successfully!!</h2>
                                </div>
                            )}
                        </div>
                    </div>

                    <h2 className='uppercase text-lg font-bold mb-2'>Size:</h2>
                    <div className='flex items-center gap-4 mb-8'>
                        <div className='bg-black px-8 rounded-2xl py-2'>
                            <h4 className='text-gray-400 text-sm'>Depth</h4>
                            <h2 className='text-base text-white'>{product.dimensions.depth}cm</h2>
                        </div>
                        <div className='bg-black px-8 rounded-2xl py-2'>
                            <h4 className='text-gray-400 text-sm'>Height</h4>
                            <h2 className='text-base text-white'>{product.dimensions.height}cm</h2>
                        </div>
                        <div className='bg-black px-6 rounded-2xl py-2'>
                            <h4 className='text-gray-400 text-sm'>Width</h4>
                            <h2 className='text-base text-white'>{product.dimensions.width}cm</h2>
                        </div>
                        <div className='bg-black px-6 rounded-2xl py-2'>
                            <h4 className='text-gray-400 text-sm'>Weight</h4>
                            <h2 className='text-base text-white'>{product.weight}kg</h2>
                        </div>
                    </div>

                    <div className='flex gap-4 items-center'>
                        <h3 className='text-2xl'><FontAwesomeIcon icon={faTentArrowTurnLeft} /></h3>
                        <h2 className='text-lg text-gray-500'>{product.returnPolicy}</h2>
                    </div>



                    {/* <h4 className='text-gray-500 text-base'>Reviews</h4>
                <h2 className='text-lg'>{product.reviews[0].comment}</h2>
                <h2 className='text-lg'>{product.reviews[1].comment}</h2>
                <h2 className='text-lg'>{product.reviews[2].comment}</h2>
                <h2 className='text-lg'>{product.reviews[2].rating}</h2>
                <h2 className='text-lg'>{product.reviews[2].reviewerName}</h2>
                <h2 className='text-lg'>{product.reviews[2].reviewerEmail}</h2> */}
                </div>

            </div>
            <h3 className='text-2xl mb-16 underline underline-offset-[15px] text-center font-normal uppercase'>you might also like</h3>
            <Slider />
        </>
    )
}