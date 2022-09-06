import React, { useState } from "react";
import "./landingpage.css";
import "../LandingPage.css";

const DataFlow = () => {

    return (
        <div className="LP_DF" id="easy-flow">
            <div className="LP_DF_content">
                <span className="LP_heading" style={{textAlign: "center"}}>Easy data research flow</span>
                <div className="LP_DF_lists">
                    <div className="LP_hide">
                    <div className="LP_DF_list">
                        <div className="LP_DF_img"></div>
                        <div className="LP_DF_txt">
                            <span className="LP_med_thick">No Extra Fee</span>
                            <span className="LP_small_thin"
                            style={{marginTop: "5px", fontSize: "13px"}}>
                                End-to-end payments and financial management in a single 
                                solution. Meet the right platform.
                            </span>
                        </div>
                    </div>
                    <div className="LP_DF_list">
                        <div className="LP_DF_img"></div>
                        <div className="LP_DF_txt">
                            <span className="LP_med_thick">No Extra Fee</span>
                            <span className="LP_small_thin"
                            style={{marginTop: "5px", fontSize: "13px"}}>
                                End-to-end payments and financial management in a single 
                                solution. Meet the right platform.
                            </span>
                        </div>
                    </div>
                    <div className="LP_DF_list">
                        <div className="LP_DF_img"></div>
                        <div className="LP_DF_txt">
                            <span className="LP_med_thick">No Extra Fee</span>
                            <span className="LP_small_thin"
                            style={{marginTop: "5px", fontSize: "13px"}}>
                                End-to-end payments and financial management in a single 
                                solution. Meet the right platform.
                            </span>
                        </div>
                    </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DataFlow;