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
                    <div className="LP_DF_list" style={{marginLeft: "0px"}}>
                        <div className="LP_DF_img" style={{backgroundColor: "#D9F1FD"}}>1</div>
                        <div className="LP_DF_txt">
                            <span className="LP_med_thick">Setup Project</span>
                            <span className="LP_small_thin"
                            style={{marginTop: "5px", fontSize: "13px"}}>
                                Easy to use research project setup tools that’s 
                                customizable and can fit any project
                            </span>
                        </div>
                    </div>
                    <div className="LP_DF_list">
                        <div className="LP_DF_img" style={{backgroundColor: "#FFE4E3"}}>2</div>
                        <div className="LP_DF_txt">
                            <span className="LP_med_thick">Research</span>
                            <span className="LP_small_thin"
                            style={{marginTop: "5px", fontSize: "13px"}}>
                                Invite participants to join the research experience - forms 
                                submissions and focused groups
                            </span>
                        </div>
                    </div>
                    <div className="LP_DF_list">
                        <div className="LP_DF_img" style={{backgroundColor: "#E7FBFB"}}>3</div>
                        <div className="LP_DF_txt">
                            <span className="LP_med_thick">Analyze</span>
                            <span className="LP_small_thin"
                            style={{marginTop: "5px", fontSize: "13px"}}>
                               Analyse and Export clean in  supported formats and share report with stakeholders.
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