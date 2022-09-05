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
                            <span className="LP_med_thin">Get Started {">"}</span>
                            {/* <span>{"->"}</span> */}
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