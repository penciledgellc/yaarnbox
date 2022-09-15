import React, { useEffect, useRef } from "react";
import "./landingpage.css";
import "../LandingPage.css";
import { Link } from "react-router-dom";
// import Lottie from "lottie-react";
// import animation from "../../../assets/slozfelbcp.json";
// import man from "../../../assets/new_willowy-man.png";
// import video from "../../../assets/video-iframe.png";
import SVGs from "../../../assets/SVGs";
import wave from "../../../assets/wave.png";

const LP_Banner = () => {

    return (
        <div className="LP_Banner" style={{backgroundImage: `url(${wave})`}}>
            <div className="LP_Banner_content">
                <div className="LP_Banner_left">
                    <h1 className="LP_big">
                        Conduct and participate in seamless user research and testing
                    </h1>
                    <span className="LP_med_thin">
                        A fully automated market research tool, 
                        for easy and seamless data collection, translation & analytics.
                    </span>
                    <Link to="how-it-works" className="LP_video"
                    style={{textDecoration: "none"}}>
                        {/* <img src={video} /> */}
                        <div className="LP_Play">{SVGs.Play}</div>
                        <span className="LP_small_thick">See How It Works</span>
                    </Link>
                </div>
                <div className="LP_Banner_right"
                style={{background: "#22D497"}}>
                    {/* <img src={man} /> */}
                    {/* <Player autoPlay loop src="" */}
                    {/* <Lottie animationData={animation} loop={true} autoPlay={true} /> */}
                </div>
            </div>
        </div>
    )
}

export default LP_Banner;