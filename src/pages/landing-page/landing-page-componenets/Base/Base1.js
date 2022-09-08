import React from "react";
import "../../LandingPage.css";
import "./Base.css";
import { useNavigate } from "react-router-dom";
import woman from "../../../../assets/new_woman_with_phone.png";
import dots from "../../../../assets/dots.png";
import wave from "../../../../assets/wave.png";

const BaseOne = () => {
    const navigate = useNavigate();

    return (
        <div className="Base_one" style={{backgroundImage: `url(${wave})`}}>
            <div className="Base_one_content">
                <div className="Base_one_left">
                    <div className="LP_Base_txt">
                        <span className="LP_small_thick">EARNING OPPORTUNITY</span>
                        <span className="LP_heading"
                        style={{marginTop: "20px"}}>
                            Earn income participating  
                            in data research projects
                        </span>
                        <span className="LP_small_thin"
                        style={{marginTop: "25px"}}>
                            Join research project  remotely on Yaarnbox Max and earn income 
                            as a data research participant with points you can convert to cash.
                        </span>
                        <div className="LP_buttons" 
                        onClick={() => navigate("/signup")}
                        style={{marginTop: "30px", fontSize: "19px", padding: "15px 35px"}}>
                            Sign Up
                        </div>
                    </div>
                </div>
                <div className="Base_one_img">
                    <img src={dots} className="Base_one_dots" />
                    <img src={woman} className="Base_one_image" />
                </div>
            </div>
        </div>
    )
}

export default BaseOne;