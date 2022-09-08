import React, { useState } from "react";
import "../landingpage.css";
import "./DR.css";
import "../../LandingPage.css";
import { useNavigate } from "react-router-dom";
import illustrate from "../../../../assets/Illustration.png";
// import cards from "../../../../assets/Cards.png";
import cards from "../../../../assets/new_card.png";

const DataResearch = () => {
    const navigate = useNavigate();
    return (
        <div className="LP_DR" id="data-research">
            <div className="LP_DR_content">
                <span className="LP_heading" style={{textAlign: "center"}}>Data research made easy</span>
                <div className="LP_DR_lists">
                    <div className="LP_DR_img">
                        <img src={illustrate} />
                    </div>
                    <div>
                        <div className="LP_DR_txt">
                            <span className="LP_small_thick">ALL IN ONE PLATFORM</span>
                            <span className="LP_med_thick">
                                Qualitative & quantitative data research
                            </span>
                            <span className="LP_small_thin">
                                Create custom data source forms - surveys, polls, trivias and more.
                                And use focused groups chats with audio and video conferencing to pull data from users. 
                            </span>
                        </div>
                    </div>
                    <div id="data_mining">
                        <div className="LP_DR_txt">
                            <span className="LP_small_thick">DATA MINING</span>
                            <span className="LP_med_thick">Analytics & Visualization</span>
                            <span className="LP_small_thin">
                                Mine and make sense of your research data effectively and export 
                                with visualization in charts, graphs, heatmap, wordcloud and translation tools.  
                            </span>
                            <div className="LP_buttons"
                            onClick={() => navigate("/signup")}
                            style={{marginTop: "30px", fontSize: "19px", padding: "15px 35px",width:"max-content"}}
                            >
                                Sign Up
                            </div>
                        </div>
                    </div>
                    <div className="LP_DR_img" id="sec_img">
                        <img src={cards} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DataResearch;