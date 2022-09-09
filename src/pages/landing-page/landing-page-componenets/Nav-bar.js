import React, { useState } from "react";
import "./landingpage.css";
import "../LandingPage.css";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../../assets/yaarnbox-dark.png";

const Navbar = ({ full, toggleNav }) => {
    const [products, setProducts] = useState(false);
    const list = [
        "Survey & Questionnaire forms", "Polls and trivia forms",
        "Polls and trivia forms", "Video conferencing ",
        "Chat rooms ", "Data analytics"
    ];
    const navigate = useNavigate();

    const scrollToDiv = (val) => {
        const ele = document.getElementById(val);
        if(ele) {
            ele.scrollIntoView(({
                behavior: "smooth"
            }))
        }
    }

    return (
        <div className="LP_Nav">
            <div className="LP_Nav_content">
                <div className="yaarnlogo">
                    <Link to="/" className="logo_route"><img src={logo} /></Link>
                    <div className="LP_hamburger">
                    {!full ?
                            <svg width="28" height="20" viewBox="0 0 28 20" fill="none" 
                            xmlns="http://www.w3.org/2000/svg" onClick={toggleNav}>
                                <rect width="28" height="2" fill="white"/>
                                <rect y="9" width="28" height="2" fill="white"/>
                                <rect y="18" width="28" height="2" fill="white"/>
                            </svg> :
                            <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" 
                            fill="white" width="28" height="20" onClick={toggleNav}
                            xmlnsXlink="http://www.w3.org/1999/xlink" 
                            style={{color: "white"}} x="0px" y="0px"
                            viewBox="0 0 512 512" xmlSpace="preserve">
                                <g>
                                    <g>
                                        <path d="M286.17,256L505.752,36.418c8.331-8.331,8.331-21.839,0-30.17c-8.331-8.331-21.839-8.331-30.17,0L256,225.83L36.418,6.248
                                            c-8.331-8.331-21.839-8.331-30.17,0c-8.331,8.331-8.331,21.839,0,30.17L225.83,256L6.248,475.582
                                            c-8.331,8.331-8.331,21.839,0,30.17c8.331,8.331,21.839,8.331,30.17,0L256,286.17l219.582,219.582
                                            c8.331,8.331,21.839,8.331,30.17,0c8.331-8.331,8.331-21.839,0-30.17L286.17,256z"/>
                                    </g>
                                </g>
                            </svg>
                        }
                    </div>
                </div>
                {/* <div className="LP_Nav_trans"> */}
                <div className="LP_links">
                    <div className="LP_link" id="products-id">
                        <span
                        onClick={() => setProducts(!products)}>
                            Products
                            <svg width="15px" height="15px" viewBox="0 0 24 24" 
                            style={{transform: !products?"rotate(0deg)":"rotate(180deg)"}}
                            xmlns="http://www.w3.org/2000/svg">
                                <rect x="0" fill="none" width="14" height="14"/>
                                <g><path d="M7 10l5 5 5-5"/></g>
                            </svg>
                        </span>
                        <div className="products_dropdowns">
                                {list.map((val, idx) => (
                                    <div className="products_dropdown" key={idx}>{val}</div>
                                ))}
                        </div>
                        
                    </div>
                    <div className="LP_link" onClick={() => scrollToDiv("data-research")}>
                        <span>Features</span>
                    </div>
                    <div className="LP_link">
                        <span>Pricing</span>
                    </div>
                    <div className="LP_link" onClick={() => scrollToDiv("easy-flow")}>
                        <span>How it works</span>
                    </div>
                </div>
                <div className="LP_signin_signup">
                    <div className="LP_signin" onClick={() => navigate("/signin")}>Signin</div>
                    <div className="LP_buttons" onClick={() => navigate("/signup")}>Signup</div>
                </div>
                {/* </div> */}
            </div>
            
        </div>
    )
}

export default Navbar;