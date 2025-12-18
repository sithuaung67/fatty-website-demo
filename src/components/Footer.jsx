import React, { useState } from 'react'
import { Mail } from 'lucide-react';
import logo from "../assets/logo.png"
import { Facebook, Instagram, Twitter, Github } from 'lucide-react';


const Footer = () => {

    const [emailInputValue, setEmailInputValue] = useState('');

    const handleInputChange = (e) => {
        const { value } = e.target;
        setEmailInputValue(value.trim())
    }

    return (
        <div className='w-full h-[75lvh] bg-[#333333] rounded-t-4xl flex flex-col gap-6 text-[#FFFFFF]'>
            <div className='flex flex-col items-center gap-4 text-[#FFFFFF] px-6 pt-6 mb-2 shrink-0'>
                <h1 className='text-5xl font-bold capitalize'>Ready to get our new stuff?</h1>
                <h1 className='text-5xl font-semibold capitalize mb-2'>Our Latest Collection</h1>
                <label className='relative min-w-100 bg-[#FFFFFF] rounded-full text-[#333333]'>
                    <input id='email-input' type='text' value={emailInputValue} onChange={handleInputChange} placeholder='Enter your email...' className='text-[#333333] bg- px-12 py-2 w-full rounded-full outline-[#A78A5C]' />
                    <Mail size={32} className='absolute top-1 left-1 bottom-1 bg-[#333333] rounded-full p-1 text-white'/>
                    <button className='absolute top-1 right-1 bottom-1 px-4 text-[#FFFFFF] cursor-pointer bg-[#333333] hover:bg-[#801421] transition-all duration-300 rounded-full'>Send</button>
                </label>
            </div>
            <div className='bg-[#801421] grow rounded-t-full flex gap-16 overflow-hidden items-center justify-center'>
                <div className='w-1/3 flex flex-col gap-3'>
                    <div className='flex items-center gap-1'>
                        <img src={logo} alt='brand-logo' className='size-22 object-cover' />
                        <span className='text-2xl font-bold'>Burmese Shave Club</span>
                    </div>
                    <p className='text-wrap font-semibold text-sm'>
                        Lorem ipsum dolor sit amet consectetur adipisi Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus, voluptate!  Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aperiam, recusandae? Veniam laudantium, sunt expedita obcaecati libero, dolorem quidem impedit sequi ab corrupti repellendus perspiciatis ullam nisi amet, quia officiis possimus.
                    </p>
                    <div className='flex gap-4' >
                        <Facebook  className='bg-[#FFFFFF] text-[#333333] rounded-full p-1 size-8'/>
                        <Instagram  className='bg-[#FFFFFF] text-[#333333] rounded-full p-1 size-8'/>
                        <Twitter  className='bg-[#FFFFFF] text-[#333333] rounded-full p-1 size-8'/>
                        <Github  className='bg-[#FFFFFF] text-[#333333] rounded-full p-1 size-8'/>
                    </div>
                </div>
                <div className='flex flex-col gap-2 -translate-y-8'>
                    <h1 className='font-bold text-xl'>Customer Services</h1>
                    <ul className='text-md space-y-1'>
                        <li>
                            My Account
                        </li>
                        <li>
                            Track Your Order
                        </li>
                        <li>
                            Return
                        </li>
                        <li>
                            FAQ
                        </li>
                    </ul>
                </div>
                <div className='flex flex-col gap-2 -translate-y-11.5'>
                    <h1 className='font-bold text-xl'>Contact Info</h1>
                    <ul className='text-md space-y-1'>
                        <li>
                            09-123456789
                        </li>
                        <li>
                            myanmarshaveclub@gmail.com
                        </li>
                        <li>
                            Some Address Some Address
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Footer;