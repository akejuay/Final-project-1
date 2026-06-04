import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function DropdownMenu() {
    const [open, setOpen] = useState(false)

    return (
        <div
            className="relative"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
        >

            <button className='uppercase text-base'>
                <Link to="/shop">Shop</Link>
            </button>

            {/* {open && (
                <div className="fixed top-[12rem] h-96 w-full bg-white shadow-lg rounded-lg border border-gray-100 z-50">
                    <ul className="py-2 text-gray-700">
                        <li>
                            <Link to="/shop/mens" className="block px-4 py-2 hover:bg-gray-100">Men’s Fashion</Link>
                        </li>
                        <li>
                            <Link to="/shop/womens" className=" px-4 py-2 hover:bg-gray-100">Women’s Fashion</Link>
                        </li>
                        <li>
                            <Link to="/shop/accessories" className="block px-4 py-2 hover:bg-gray-100">Accessories</Link>
                        </li>
                        <li>
                            <Link to="/shop/shoes" className="block px-4 py-2 hover:bg-gray-100">Shoes</Link>
                        </li>
                    </ul>
                </div>
            )} */}
        </div>
    )
}
