import React from "react";
import "./landingpage.css";
import "../LandingPage.css";
import { Link } from "react-router-dom";
import man from "../../../assets/willowy-man.png";
import video from "../../../assets/video-iframe.png";

const LP_Banner = () => {

    return (
        <div className="LP_Banner">
            <div className="LP_Banner_content">
                <div className="LP_Banner_left">
                    <h1 className="LP_big">1-single platform to ease consumer data research</h1>
                    <span className="LP_med_thin">
                        A fully automated market research tool, 
                        for easy and seamless data collection, translation & analytics.
                    </span>
                    <Link to="how-it-works" className="LP_video"
                    style={{textDecoration: "none"}}>
                        <img src={video} />
                        <span className="LP_small_thick">See How It Works</span>
                    </Link>
                </div>
                <div className="LP_Banner_right">
                    <img src={man} />
                </div>
            </div>
        </div>
    )
}

export default LP_Banner;