import React, { useState } from 'react'
import { Link } from "react-router-dom"
import { Plus, Minus, Car, Album } from 'lucide-react';


const ProductSelector = ({ product }) => {

    const [count, setCount] = useState(0);

    const handleIncreaseCount = () => {
        setCount(count + 1)
    } 

    const handleDecreaseCount = () => {
        if (count > 0) setCount(count - 1)
    }

    return (
        <div className='w-full flex flex-col gap-5'>
            <div className='border-y border-gray-400 pt-2 pb-6'>
                <h3 className='mb-5 font-bold text-xl text-[#801421]'>Choose a Color</h3>
                <ul className='flex gap-4'>
                    {product.colors.map((c, idx) => (
                        <li key={idx} className='px-4 py-2 rounded-full cursor-pointer transition-all duration-300 bg-[#A78A5C] hover:bg-[#801421] text-[#333333] hover:text-[#FFFFFF] ring ring-offset-2 ring-[#A78A5C]'>
                            {c.name}
                        </li>
                    ))}
                </ul>
            </div>
            <div className='flex flex-col gap-6 border-gray-400 pb-5'>
                <div className='flex justify-start gap-8 font-semibold'>
                    <div className='bg-[#999999] text-[#801421] flex items-center justify-center w-40 rounded-full px-6 py-2'>
                        <Minus onClick={handleDecreaseCount} className='cursor-pointer'/>
                        <input type='text' value={count} className='w-4/5 text-center' disabled={true} />
                        <Plus onClick={handleIncreaseCount} className='cursor-pointer'/>
                    </div>
                    <p>
                        Only <span className='text-[#A78A5C] font-semibold'>12 items</span> left! <br /> Don't miss it.
                    </p>
                </div>
                <div className='flex gap-6'>
                    <button className='bg-[#801421] text-[#A78A5C] px-4 w-50 py-3 rounded-full text-lg cursor-pointer' >
                        Buy Now
                    </button>
                    <button className='text-[#801421] border-[#801421] border px-4 w-50 py-3 rounded-full text-lg cursor-pointer' >
                        Add to Cart
                    </button>
                </div>
            </div>
            <div className='rounded-lg border border-gray-300 shadow-md w-full'>
                <div className='flex items-start gap-2 p-4 border-b border-gray-300 shadow'>
                    <Car size={30}/>
                    <div>
                        <h1 className='text-lg font-semibold'>Free Delivery</h1>
                        <Link to={`#`} className='text-md underline underline-offset-2 text-[#A78A5C] hover:text-[#333333] transition-all duration-300'>
                            Enter Your Postal Code for Delivery Availability
                        </Link>
                    </div>
                </div>
                
                <div className='flex items-start gap-2 p-4'>
                     <Album />
                    <div>
                        <h1 className='text-lg font-semibold'>Return Delivery</h1>
                        <span>Free 30 days Delivery Returns.</span>
                        <Link to={`#`} className='text-md underline underline-offset-2 ms-1 text-[#A78A5C] hover:text-[#333333] transition-all duration-300'>
                            Details
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductSelector