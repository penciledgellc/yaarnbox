import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Banner from "./landing-page-componenets/Banner";
import Base from "./landing-page-componenets/Base/Base";
import Brands from "./landing-page-componenets/Brands/Brands";
import DataFlow from "./landing-page-componenets/dataFlows/dataFlows";
import DataResearch from "./landing-page-componenets/DataResearch/DataResearch";
import Navbar from "./landing-page-componenets/Nav-bar";
import Pricing from "./landing-page-componenets/Pricing/Pricing";
// import Testimonials from "./landing-page-componenets/Testimonials/Testimonials";
import "./LandingPage.css";
import VideoPopup from "./videoPopup/videoPopup";

const LandingPage = () => {
    const [full, setFull] = useState(false);
    const toggleNav = () => {
        setFull(!full);
    }

    return (
        <div className="LandingPage_view">
            <div className={`LandingPage_Navbar${full}`}>
                <Navbar toggleNav={toggleNav} full={full} />
            </div>
            <div className={`LandingPage_Main${full}`}>
                <Banner />
                <Brands />
                <DataResearch />
                <DataFlow />
                {/* <Testimonials /> */}
                <Pricing />
                <Base />
            </div> 
            <Routes>
                <Route path="how-it-works" element={<VideoPopup />} />
            </Routes>
        </div>
    )
}

export default LandingPage;