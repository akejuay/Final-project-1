import React, { useEffect, useState } from "react"
import { useGetProductsQuery } from "../features/products/ProductApi"
import { useDispatch } from "react-redux"
import { addToCart } from "../features/products/cart/cartSlice"
import { Link } from "react-router-dom"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Pagination, Navigation } from "swiper/modules"
import "swiper/css"
import "swiper/css/pagination"
import "swiper/css/navigation"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCartPlus } from "@fortawesome/free-solid-svg-icons"
import Preloader from "../components/Preloader"

export default function Home() {


    return (
        <div className="max-w-7xl mx-auto">
            <div className='grid grid-cols-2 gap-4'>
                <div>
                    <div className="bg-cover mb-4 bg-center bg-[url(./images/img.webp)] h-[42rem]">
                        <div className='flex flex-col justify-center items-center h-full'>
                            <h5 className='font-thin text-5xl text-center mb-4 text-gray-400 uppercase'>ready to party</h5>
                            <p className='uppercase text-gray-400 text-xl'>all from $10</p>
                        </div>
                    </div>
                </div>
                <div className=' columns-2 gap-4'>
                    <div className="bg-cover mb-4 bg-center h-80 bg-[url(./images/img2.webp)]">
                        <div className='flex flex-col justify-center items-center h-full'>
                            <h5 className='font-medium text-lg text-center mb-4 text-white uppercase'>new looks</h5>
                            <p className='uppercase text-white text-center text-3xl font-medium px-16'>have landed</p>
                        </div>
                    </div>

                    <div className="bg-cover mb-4 bg-center h-[21rem] relative bg-[url(./images/img3.webp)]">
                        <div className=' absolute bottom-4 bg-white/40 px-16 py-4 left-8 '>
                            <p className=' tracking-[0.1rem] mb-2 text-gray-400 italic'>spring / summer</p>
                            <p className='font-medium text-black text-sm tracking-[0.1rem] uppercase text-center'>now 2 for $25</p>
                        </div>
                    </div>

                    <div className="bg-cover mb-4 bg-center h-[27rem] relative bg-[url(./images/img4.webp)]">
                        <div className=' absolute bottom-4 bg-white/40 px-16 py-4 left-8 '>
                            <p className=' tracking-[0.1rem] mb-2 text-gray-400 italic'>fashion jewelry</p>
                            <p className='font-medium text-black text-sm tracking-[0.1rem] uppercase text-center'>now 2 for $25</p>
                        </div>
                    </div>


                    <div className="bg-cover mb-4 bg-center h-56 relative bg-[url(./images/img5.webp)]">
                        <div className='flex flex-col justify-center items-center h-56'>
                            <h3 className='uppercase px-16 text-center mb-12 text-4xl text-white'><span className='font-bold'>Free</span> shipping</h3>
                            <p className='uppercase text-sm text-white font-bold'>orders of $95 or more</p>
                        </div>
                    </div>
                </div>
            </div>

            <section className="mb-32">
                <div className='py-24 mb-12'>
                    <h2 className='mb-5 font-medium text-xl tracking-[0.3rem] text-center'>ALYSUM IS A PREMIUM ECOMMERCE THEME.</h2>
                    <p className='text-gray-500 text-center'>Quisque euismod pretium lacinia. Vivamus sollicitudin placerat sit amet sagittis. Mauris ac ante porta, pellentesque lacus.</p>
                </div>
                <div>
                    <h3 className='uppercase mb-16 text-xl font-normal underline text-center underline-offset-[14px]'>Shop by category</h3>
                    <div className='grid grid-cols-4 gap-8'>
                        <Card bgImage="./images/category_dresses.webp" bio="New season, new" category="dresses" />
                        <Card bgImage="./images/category_shirk.webp" bio="Save over $20.00 on" category="shoes" />
                        <Card bgImage="./images/category_shoes.webp" bio="Hot trend to try" category="women" />
                        <Card bgImage="./images/category_newin.webp" bio="Starting at $25.00" category="new in" />
                    </div>
                </div>

            </section>

            <h3 className='uppercase mb-16 text-xl font-normal underline text-center underline-offset-[14px]'>latest products</h3>
            <Slider />
        </div>
    )
}


function Card({ bgImage, bio, category }) {
    return (
        <div className={`bg-cover bg-center h-[26rem] relative`} style={{ backgroundImage: `url(${bgImage})` }}>
            <div className='absolute bottom-4 bg-white/80 py-4 left-4 right-4'>
                <p className='text-center tracking-[0.1rem] mb-2 text-black italic'>{bio}</p>
                <p className='font-medium text-black text-xl tracking-[0.1rem] uppercase text-center'>{category}</p>
            </div>
        </div>
    )
}

export function Slider() {
    const [open, setOpen] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false)
        }, 3500);

        return () => clearTimeout(timer)
    }, [])
    const dispatch = useDispatch()
    const { data, error, isLoading } = useGetProductsQuery()

    if (isLoading) return <Preloader />
    if (error) return <p className="text-center mt-10">Error fetching products</p>

    const products = data?.products || []
    console.log(products);

    return (
        <Swiper
            spaceBetween={40}
            slidesPerView={4}
            loop={true}
            autoplay={{
                delay: 3500,
                disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            // navigation={true}
            modules={[Autoplay, Pagination, Navigation]}
            className="mySwiper"
            breakpoints={{
                320: { slidesPerView: 1 },
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 4 },
            }}
        >
            {products.map((product) => (
                <SwiperSlide key={product.id}>
                    <Link to={`/product/${product.id}`} className="px-8 mb-12 relative" onMouseEnter={() => setOpen(product.id)} onMouseLeave={() => setOpen(null)}>
                        <div className="border-4 rounded-lg h-96 mb-8 px-8 py-2">
                            <img
                                src={product.thumbnail}
                                alt={product.title}
                                className="w-full mb-8"
                            />

                            <div className="flex justify-between gap-12 mb-4 items-center">
                                <h2 className="font-normal text-gray-600">{product.title}</h2>
                                <p className="text-black">${product.price}</p>
                            </div>
                            <div className="flex justify-center items-center" key={product.id}>
                                <button
                                    onClick={() => dispatch(addToCart(product))}
                                    className="uppercase text-lg cursor-pointer bg-black px-8 py-2 text-white rounded-lg"
                                >
                                    {/* <FontAwesomeIcon icon={faCartPlus} /> */}
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </Link>
                </SwiperSlide>
            ))}
        </Swiper>
    )
}