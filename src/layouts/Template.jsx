import React, { Suspense } from "react"
import { Outlet } from "react-router-dom"
import PrimaryNavbar from "../components/PrimaryNavbar";
import Footer from "../components/Footer";
import BottomMostFooter from "../components/BottomMostFooter";

const Template = () => {
    return (
        <div className="w-full bg-[#FCFBF8] px-18 py-22 relative">
            <PrimaryNavbar />
            <Outlet />
            <Footer />
            <BottomMostFooter />
        </div>
    );
};

export default Template;