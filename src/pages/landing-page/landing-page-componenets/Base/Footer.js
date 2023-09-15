import React from "react";
import "../../LandingPage.css";
import "./Base.css";
import { Link } from "react-router-dom";
import logo from "../../../../assets/yaarnbox-light.png";
import google from "../../../../assets/Google.png";
import apple from "../../../../assets/Apple.png";
import penciledgeLogo from "../../../../assets/mobile-logo-penciledge.png";
import insightlicsLogo from "../../../../assets/Insightlics.svg";

const Footer = () => {

    return (
        <div className="LP_Footer">
            <div className="LP_Footer_Main">
                <div className="LP_Footer_main_content">
                    <div className="LP_Footer_divs">
                        <div className="LP_Footer_img">
                            <img src={insightlicsLogo} style={{ objectFit: 'contain', width: '20rem' }} />
                        </div>
                        <span className="LP_small_thin">
                            insightlics is a market research platform with 
                            automations, data mining tools, chats, analytics, reporting and more 
                        </span>
                        <div className="mobile_apps">
                            <a href="#" className="mobile_apps_img">
                                <img src={google} />
                            </a>
                            <a href="#" className="mobile_apps_img"
                            style={{marginLeft: "15px"}}>
                                <img src={apple} />
                            </a>
                        </div>
                    </div>
                    <div className="LP_Footer_divs">
                        <span className="LP_small_thick">Company</span>
                        <div className="LP_Footer_divs_lists">
                            <Link to="#" className="LP_Footer_link">About Us</Link>
                            <Link to="#" className="LP_Footer_link">Careers</Link>
                            <Link to="#" className="LP_Footer_link">Pricing</Link>
                            <Link to="#" className="LP_Footer_link">Privacy policies</Link>
                        </div>
                    </div>
                    <div className="LP_Footer_divs">
                        <span className="LP_small_thick">Products</span>
                        <div className="LP_Footer_divs_lists">
                            <Link to="#" className="LP_Footer_link">Survey & Polls</Link>
                            <Link to="#" className="LP_Footer_link">Focus group sessions</Link>
                            <Link to="#" className="LP_Footer_link">Data analysis</Link>
                            <Link to="#" className="LP_Footer_link">Reporting</Link>
                        </div>
                    </div>
                </div>
            </div>
            <div className="LP_Footer_Base">
                <div className="LP_Footer_Base_left">
                    <span className="LP_small_thin">
                        {new Date().getFullYear()} insightlics. All rights reserved.  - 
                    </span>
                    <Link to="#" className="LP_Footer_link">Terms of Service</Link>
                </div>
                {/* <div className="LP_Footer_Base_right">
                    <span className="LP_small_thin">
                        By Pierrine Consulting Limited 
                    </span>
                </div> */}
            </div>
        </div>
    )
}

export default Footer;