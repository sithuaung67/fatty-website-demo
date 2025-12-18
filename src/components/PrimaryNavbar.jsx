import React, { useRef, useState, useEffect } from "react"
import { Search, UserRoundPen, ShoppingCart, ChevronDown } from "lucide-react"
import { NavLink, useNavigate } from "react-router-dom"
import logo from "../assets/logo.png"

const PrimaryNavbar = () => {
    const navigate = useNavigate()
    const [open, setOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const scrollYRef = useRef(0);
    const [searchInput, setSearchInput] = useState('');

    const options = [
        { id: 1, name: "After Shave" },
        { id: 2, name: "Body & Shower" },
        { id: 3, name: "Electric Shaver" },
        { id: 4, name: "Men Razor" },
        { id: 5, name: "Shaving Gel" },
        { id: 6, name: "Skin Care" },
        { id: 7, name: "Women Razor" },
    ]

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > scrollYRef.current && currentScrollY > 80) {
                setHidden(true);
                setOpen(false);
            } else {
                setHidden(false);
            }

            scrollYRef.current = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleClick = (e) => {
        setOpen(!open)
    }

    const handleSearchInputChange = (e) => {
        setSearchInput(e.target.value.toLowerCase());
    }

    return (
        <nav className={`w-full fixed top-0 left-0 z-50 transition-transform duration-300 ease-in-out ${hidden ? "-translate-y-full" : "translate-y-0"} bg-[#801421] px-18 text-[#FFFFFF]`}>
            <div className="w-full h-22 flex justify-between items-center ">
                <img src={logo} alt="brand-logo" className="size-22 object-cover" />
                <div className="flex justify-center gap-4 font-extrabold text-md items-center h-full">
                    <div className="h-full flex items-center" >
                        <NavLink to={'/'} className={
                            ({ isActive }) => isActive ? "bg-[#A78A5C] uppercase text-[#333333] rounded-lg px-4" : "px-4 hover:underline hover:decoration-straight hover:decoration-[#A78A5C] uppercase hover:underline-offset-6"
                        }>
                            <span>Home</span>
                        </NavLink>
                    </div>
                    <div className="h-full flex items-center justify-center cursor-pointer relative" >
                        <div onClick={handleClick} className={`text-[#FFFFFF] px-4 uppercase flex gap-3`}>
                            <span>Categories</span>
                            <ChevronDown className={`transition-transform duration-300 ${open ? 'rotate-180' : 'rotate-0'}`} />
                        </div>
                        <ul className="absolute top-21 left-4">
                            {options.map((op, idx) => (
                                <li key={idx} className={`${open ? "h-10 py-1.5 px-2 border-b" : 'h-0'} rounded-lg overflow-hidden transition-all duration-300 bg-[#801421]`}>
                                    {op.name}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="h-full flex items-center" >
                        <NavLink to={'/shave-essentials'} className={
                            ({ isActive }) => isActive ? "bg-[#A78A5C] uppercase text-[#333333] rounded-lg px-4" : "px-4 hover:underline hover:decoration-straight hover:decoration-[#A78A5C] uppercase hover:underline-offset-6"
                        }>
                            About Us
                        </NavLink>
                    </div>
                    <div className="h-full flex items-center" >
                        <NavLink to={'/gift-sets'} className={
                            ({ isActive }) => isActive ? "bg-[#A78A5C] uppercase text-[#333333] rounded-lg px-4" : "px-4 hover:underline hover:decoration-straight hover:decoration-[#A78A5C] uppercase hover:underline-offset-6"
                        }>
                            Contact Us
                        </NavLink>
                    </div>
                </div>
                <div className="flex justify-center items-center gap-8 pe-4 py-3">
                    <label className="relative min-w-60 bg-[#FFFFFF] rounded-full text-[#333333]">
                        <input type="text" value={searchInput} onChange={handleSearchInputChange} placeholder="Search items..." className="w-full py-2 px-3 rounded-full outline-[#A78A5C]"/>
                        <Search className="absolute top-2 right-2"/>
                    </label>
                    <UserRoundPen />
                    <ShoppingCart onClick={() => navigate("/cart")} className="cursor-pointer"/>
                </div>
            </div>
        </nav>
    )
}

export default PrimaryNavbar