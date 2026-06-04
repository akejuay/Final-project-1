import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartPlus, faL, faLock } from '@fortawesome/free-solid-svg-icons'
import { faUser } from '@fortawesome/free-regular-svg-icons'
import DropdownMenu from './DropdownMenu'
import Cart from '../Pages/Cart'



function NavBar() {
    const cartCount = useSelector((state) => state.cart.items.length)
    const [open, setOpen] = useState(false)


    return (
        <>
            <header className='max-w-7xl mx-auto py-8 flex items-center justify-between' onClick={() => { setOpen(false) }}>
                <div className='w-[22%]'>
                    <input type="search" className='border border-gray-500 px-4 w-full py-2 outline-none rounded-2xl' placeholder='Search....' />
                </div>
                <div>
                    <h1 className='text-6xl text-black/70 font-serif font-medium'>Alysum</h1>
                </div>
                <div className='flex gap-12'>
                    <button className=' cursor-pointer'><FontAwesomeIcon icon={faLock} /></button>
                    <button className=' cursor-pointer'> <FontAwesomeIcon icon={faUser} /></button>
                    <button className=' cursor-pointer' onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
                        <FontAwesomeIcon icon={faCartPlus} />({cartCount})
                        {open && (
                            <Cart />
                        )}
                    </button>
                </div>
            </header>

            <nav >
                <ul className='text-black font-bold flex mt-12 mb-6 justify-center items-center gap-20'>
                    <li><Link to='/' className='uppercase text-base'>Home</Link></li>
                    <DropdownMenu />
                    <li><Link to='/blog' className='uppercase text-base'>blog</Link></li>
                    <li><Link to='/features' className='uppercase text-base'>features</Link></li>
                </ul>
            </nav>

            <div className='bg-black h-1.5 w-full max-w-7xl mx-auto border-4 mb-8 border-gray-600 border-t-0 border-x-0'></div>
        </>
    )
}

export default NavBar