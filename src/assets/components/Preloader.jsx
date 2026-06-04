import React from 'react'

const Preloader = () => {
    return (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-orange-100 z-50">
            <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-6"></div>
            <h1 className="text-2xl font-bold text-orange-800 uppercase tracking-widest animate-pulse">
                Loading
            </h1>
            <p className="mt-2 text-orange-700 text-sm">Please wait...</p>
        </div>
    )
}

export default Preloader