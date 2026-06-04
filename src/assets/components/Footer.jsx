import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

export default function Footer() {
    return (
        <div className='py-32'>
            <p className='text-2xl tracking-[0.3rem] mb-12 text-center leading-8 uppercase'>stay up to date</p>
            <div className='flex justify-center items-center'>
                <div className='relative w-[50%] items-center mb-44'>
                    <p className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400'><FontAwesomeIcon icon={faArrowRight} /></p>
                    <input type="text" placeholder='Enter your email address' className='w-full py-2 border border-x-0 border-t-0 pl-5 text-xl outline-none' />
                </div>
            </div>

            <footer className='max-w-7xl grid'>
                <div>
                    <h5 className='text-base tracking-[0.2rem] font-medium uppercase'>contact details</h5>
                </div>
            </footer>
        </div>
    )
}
