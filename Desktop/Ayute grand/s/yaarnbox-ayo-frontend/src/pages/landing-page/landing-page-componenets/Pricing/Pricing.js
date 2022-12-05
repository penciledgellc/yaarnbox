import React, { useState } from "react";
import "./Pricing.css";
import "../landingpage.css";
import "../../LandingPage.css";
import data from "./data";

const Pricing = () => {

    const [pricingType, setPricingType] = useState("monthly");
    // &#8358;

    return (
        <div className="LP_Pricing" id="pricing">
            <div className="LP_Pricing_content">
                <span className="LP_heading">Our Pricing</span>
                {/* <div className="LPP_top">
                    <div className="LPP_top_content">
                        <span
                        style={{color:pricingType==="monthly"?"#0076F7":"black"}}
                        >Billed Monthly</span>
                        <div className="LPP_toggle"  style={{marginLeft: "15px"}}
                        onClick={
                            () => setPricingType(pricingType==="monthly"?"yearly":"monthly")
                        }>
                            <div className="LPP_toggle_bar"
                            style={{
                                transform: `translateX(${pricingType==="monthly"?"3px":"37px"})`
                            }}
                            ></div>
                        </div>
                        <span 
                        style={{marginLeft: "15px",color:pricingType==="yearly"?"#0076F7":"black"}}>
                            Billed Yearly {"(save 15%)"}</span>
                    </div>
                </div> */}
                <div className="LPP_main">
                    <ul className="LPP_main_content">
                        {data[pricingType].map((val, idx) => (
                            <li className="Pricing_container" key={`pricing-div-${idx}`}>
                                <div className="Pricing_content">
                                    <div className="Pricing_content_top">
                                        <span className="Pricing_big_txt">{val.type}</span>
                                        <div>
                                            <span className="Pricing_big_txt">
                                                {val.price}
                                            </span>
                                            <span className="Pricing_small_txt">
                                                {/* /{pricingType} */}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="Pricing_content_desc">
                                        {val.desc.map((des, id) => (
                                            <div className="Pricing_content_desc_txt"
                                            key={`description-${id}`}>
                                                {data.svg}
                                                <span>{des}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="Pricing_content_base">
                                        <div className="Pricing_button">
                                            {val.button}
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Pricing;