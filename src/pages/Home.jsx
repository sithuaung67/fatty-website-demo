import React from 'react'
import ProductList from '../components/ProductList'
import bg from "../assets/image.jpg"
import ProductSlider from '../components/ProductSlider'



const Home = () => {
    return (
        <div className='w-full'>
            <img src={bg} alt='home-page-background' className='w-full h-80 object-cover mb-10' />
            <ProductList />
            <ProductSlider />
        </div>
    )
}

export default Home