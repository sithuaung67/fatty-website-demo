import React from 'react'
import { Link } from "react-router-dom"
import SorterBar from './SorterBar'
import product1 from "../assets/product-1.jpg"
import product2 from "../assets/product-2.jpg"
import product3 from "../assets/product-3.jpg"
import product4 from "../assets/product-4.jpg"
import product5 from "../assets/product-5.jpg"
import product6 from "../assets/product-6.jpg"


const ProductList = () => {

    const products = [
        { id: 1, name: "Product Title", image: product1, description: "Some Description Some Description", price: 50 },
        { id: 2, name: "Product Title", image: product2, description: "Some Description Some Description", price: 50 },
        { id: 3, name: "Product Title", image: product3, description: "Some Description Some Description", price: 50 },
        { id: 4, name: "Product Title", image: product4, description: "Some Description Some Description", price: 50 },
        { id: 5, name: "Product Title", image: product5, description: "Some Description Some Description", price: 50 },
        { id: 6, name: "Product Title", image: product6, description: "Some Description Some Description", price: 50 },
    ]

    return (
        <div className='flex flex-col gap-12'>
            <SorterBar />
            <h1 className='font-extrabold text-[#801421] text-4xl'>Recommended For You!</h1>
            <ul className='grid lg:grid-cols-4 gap-4 justify-items-center'>
            {products.length && products.map((item, idx) => (
                <li key={idx} className='w-65 h-110 rounded-xl overflow-hidden'>
                    <img src={item.image} alt='product-img' className='w-full h-[70%] object-cover rounded-md hover:scale-105 transition-scale duration-300 ease-out' draggable={false} />
                    <div className='py-2 text-[#333333] flex flex-col justify-start h-[30%] gap-1'>
                        <h1 className='text-xl font-bold'>
                            {item.name}
                        </h1>
                        <p className='text-sm'>
                            {item.description}
                        </p>
                        <Link to={`/products/${item.id}`} className='mt-5 border rounded-full px-2 py-1.5 w-1/2 text-center cursor-pointer hover:bg-[#801421] hover:text-[#FFFFFF] transition-all duration-300 hover:border-[#A78A5C]'>
                            View
                        </Link>
                    </div>
                </li>
            ))}
        </ul>
        </div>
    )
}



export default ProductList;