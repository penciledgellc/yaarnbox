import React from "react";
import "../../LandingPage.css";
import "./Base.css";
import { Link } from "react-router-dom";
import logo from "../../../../assets/yaarnbox-light.png";

const Footer = () => {

    return (
        <div className="LP_Footer">
            <div className="LP_Footer_Main">
                <div className="LP_Footer_main_content">
                    <div className="LP_Footer_divs">
                        <div className="LP_Footer_img">
                            <img src={logo} />
                        </div>
                        <span className="LP_small_thin">
                            Yaarnbox Max is a data research platform with 
                            automations, data mining tools, chats, analytics, reporting and more 
                        </span>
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
                            <Link to="#" className="LP_Footer_link">Survey & Questionnaire forms</Link>
                            <Link to="#" className="LP_Footer_link">Polls and trivia forms</Link>
                            <Link to="#" className="LP_Footer_link">Video conferencing </Link>
                            <Link to="#" className="LP_Footer_link">Chat rooms </Link>
                            <Link to="#" className="LP_Footer_link">Data analytics</Link>
                        </div>
                    </div>
                    <div className="LP_Footer_divs">
                        {/* <span className="LP_small_thick">Resources</span>
                        <div className="LP_Footer_divs_lists">
                            <Link to="#" className="LP_Footer_link">Survery Template</Link>
                            <Link to="#" className="LP_Footer_link">Questionnaire Template</Link>
                            <Link to="#" className="LP_Footer_link">Trivia Templates</Link>
                            <Link to="#" className="LP_Footer_link">Polls Template</Link>
                            <Link to="#" className="LP_Footer_link">Blogs</Link>
                        </div> */}
                    </div>
                </div>
            </div>
            <div className="LP_Footer_Base">
                <div className="LP_Footer_Base_left">
                    <span className="LP_small_thin">
                        2022 YaarnBox Max. All rights reserved.  - 
                    </span>
                    <Link to="#" className="LP_Footer_link">Terms of Service</Link>
                </div>
                <div className="LP_Footer_Base_right">
                    <span className="LP_small_thin">
                        By Pierrine Consulting Limited 
                    </span>
                </div>
            </div>
        </div>
    )
}

export default Footer;