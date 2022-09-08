import React from "react";
import "../../LandingPage.css";
import "./Base.css";
import { Link } from "react-router-dom";
import google from "../../../../assets/Google.png";
import apple from "../../../../assets/Apple.png";

const BaseTwo = () => {

    return (
        <div className="Base_two">
            <div className="Base_two_content">
                <div className="Base_two_left">
                    <div className="LP_Base_txt">
                        <span className="LP_heading">
                            Bring your data research to light with Yaarnbox Max
                        </span>
                        <span className="LP_small_thin"
                        style={{marginTop: "30px"}}>
                            Yaarnbox max is avaible in web application and 
                            mobile apps on Google play and Apple stores respectively. 
                        </span>
                        <Link to="/signup" className="get_started"
                        style={{textDecoration: "none"}}>
                            <span className="LP_med_thin">Get Started </span>
                            <svg width="28" height="17" viewBox="0 0 31 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M29.4445 11.1821L1.00001 11.1821" stroke="white" 
                                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                <path d="M18.7778 22.3333L29.4445 11.6667L18.7778 0.999999" 
                                stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </Link>
                    </div>
                </div>
                <div className="Base_two_imgs">
                    <a href="#"><img src={google} /></a>
                    <a href="#"><img src={apple} /></a>
                </div>
            </div>
        </div>
    )
}

export default BaseTwo;