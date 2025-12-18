import React, { useState } from 'react'
import ProductSelector from './ProductSelector'
import product1 from "../assets/product-1.jpg"
import product2 from "../assets/product-2.jpg"
import product3 from "../assets/product-3.jpg"
import product4 from "../assets/product-4.jpg"
import product5 from "../assets/product-5.jpg"
import product6 from "../assets/product-6.jpg"


const ProductDetail = () => {

    const products = [
        {
            id: 1, name: "Product Title", image: product1, description: "Some Description Some Description", price: 50, colors: [
                {
                    name: "black",
                    id: 1
                },
                {
                    name: "black",
                    id: 1
                },
                {
                    name: "black",
                    id: 1
                },
            ]
        },
        {
            id: 2, name: "Product Title", image: product2, description: "Some Description Some Description", price: 50, colors: [{
                name: "black",
                id: 2
            }]
        },
        {
            id: 3, name: "Product Title", image: product3, description: "Some Description Some Description", price: 50, colors: [{
                name: "black",
                id: 3
            }]
        },
        {
            id: 4, name: "Product Title", image: product4, description: "Some Description Some Description", price: 50, colors: [{
                name: "black",
                id: 4
            }]
        },
        {
            id: 5, name: "Product Title", image: product5, description: "Some Description Some Description", price: 50, colors: [{
                name: "black",
                id: 5
            }]
        },
        {
            id: 6, name: "Product Title", image: product6, description: "Some Description Some Description", price: 50, colors: [{
                name: "black",
                id: 6
            }]
        },
        {
            id: 7, name: "Product Title", image: product6, description: "Some Description Some Description", price: 50, colors: [{
                name: "black",
                id: 7
            }]
        },
        {
            id: 8, name: "Product Title", image: product6, description: "Some Description Some Description", price: 50, colors: [{
                name: "black",
                id: 8
            }]
        },
        {
            id: 9, name: "Product Title", image: product6, description: "Some Description Some Description", price: 50, colors: [{
                name: "black",
                id: 9
            }]
        },
    ]

    const [currentProduct, setCurrentProduct] = useState(products[0]);

    const handleProductChange = (p) => {
        setCurrentProduct(p)
    }

    return (
        <div className='w-full h-screen my-10 flex justify-between gap-20 items-start'>
            <div className='w-1/2 h-full shrink-0'>
                <img src={products[0].image} alt='' className='w-full h-[70%] object-contain mb-4 bg-[#F0EDE9] rounded-xl' draggable={false}/>
                <div className='h-1/4 flex items-center justify-start overflow-x-auto gap-6 bg-[#F0EDE9] rounded-xl overflow-hidden p-2'>
                    {products.filter(p => p.id !== products[0].id).map(p => (
                        <img key={p.id} src={p.image} alt='' className='h-full object-cover rounded-lg cursor-pointer' onClick={() => handleProductChange(p)} draggable={false}/>
                    ))}
                </div>
            </div>
            <div className='w-1/2 text-[#333333]'>
                <h1 className='font-bold text-4xl mb-2'>
                    {currentProduct.name}
                </h1>
                <p className='text-[17px] mb-4'>
                    {/* {currentProduct.description} */}
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque, corrupti reprehenderit id blanditiis recusandae inventore consequatur alias quia aliquam possimus voluptates, temporibus atque cupiditate enim nulla delectus nesciunt deleniti eos!
                </p>
                <div className='border-t border-gray-400 py-4 font-bold text-xl'>
                    Product Price: ${currentProduct.price}
                </div>
                <ProductSelector product={currentProduct} />
            </div>
        </div>
    )
}

export default ProductDetail