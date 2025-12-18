import React, { useState } from 'react'
import { ChevronDown, SlidersHorizontal } from 'lucide-react';

const SorterBar = () => {

    const options = [
        { id: 1, name: "After Shave" },
        { id: 2, name: "Body & Shower" },
        { id: 3, name: "Electric Shaver" },
        { id: 4, name: "Men Razor" },
        { id: 5, name: "Shaving Gel" },
        { id: 6, name: "Skin Care" },
        { id: 7, name: "Women Razor" },
    ]

    return (
        <div className='flex items-center justify-between mt-6 text-[#333333] text-sm font-semibold'>
            <div className='flex items-center justify-start gap-4'>
                {options.map((op, idx) => (
                    <select key={idx} className='bg-[#e2e2e2] rounded-full p-2 cursor-pointer'>
                        {options.map((op, idx) => (
                            <option key={op.id} value={op.id} className='bg-[#FCFBF8]'>
                                {op.name}
                            </option>
                        ))}
                    </select>
                ))}

            </div>
            <button className='flex gap-4 px-4 rounded-full bg-[#e2e2e2] py-2 items-center cursor-pointer'>
                <span>
                    All Filters
                </span>
                <SlidersHorizontal size={20}/>
            </button>
        </div>
    )
}

export default SorterBar;