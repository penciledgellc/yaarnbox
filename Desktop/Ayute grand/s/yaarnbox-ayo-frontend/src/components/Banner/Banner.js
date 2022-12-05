import React, { useEffect } from "react";
import "./Banner.css";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
// import man from "../../assets/willowy-man.png";
import Lottie from "lottie-react";
import animation from "../../assets/slozfelbcp.json";

const Banner = ({adminLogin}) => {
    const {search}= useLocation()


    const isSignup = window.location.pathname.includes("signup");
    const meetId = new URLSearchParams(search).get("meetId");
  
    const signin = meetId ? `/login?meetId=${meetId}` : '/login';
    const signup = meetId ? `/signup?meetId=${meetId}` : '/signup';
    return (
        <div className="banner">
            <div className="banner_content">
               {!adminLogin&&<div className="banner_top">
                    <div className="banner_top_texts">
                        <span className="med_light">
                            {isSignup ? "Already have an account?":"Don't have an account"}</span>
                        <Link to={isSignup ? signin : signup} className="med_light" 
                        style={{color: "#0076F7", marginLeft: "5px", textDecoration: "none"}}>
                            {isSignup ? "Sign in" : "Sign up"}
                        </Link>
                    </div>
                </div>}
                <div className="big_text">
                    <h1>1-single platform to ease consumer data research</h1>
                </div>
                <div className="banner_img">
                    {/* <img src={man} /> */}
                    <Lottie animationData={animation} loop={true} autoPlay={true} />
                </div>
            </div>
        </div>
    )
}

export default Banner;