import React, { useState } from "react";
import "../landingpage.css";
import "./DR.css";
import "../../LandingPage.css";
import { useNavigate } from "react-router-dom";
import illustrate from "../../../../assets/Illustration.png";
// import Cards from "../../../../assets/Cards.png";
import cards from "../../../../assets/new_card.png";

const DataResearch = () => {
    const navigate = useNavigate();
    return (
        <div className="LP_DR" id="data-research">
            <div className="LP_DR_content">
                <span className="LP_heading" style={{textAlign: "center"}}>Market research made easy</span>
                <div className="LP_DR_lists">
                    <div className="LP_DR_img" id="LP_DR_2">
                        <img src={illustrate} />
                    </div>
                    <div id="LP_DR_1">
                        <div className="LP_DR_txt">
                            <span className="LP_small_thick">ALL IN ONE PLATFORM</span>
                            <span className="LP_med_thick">
                                Automated Data Collection
                            </span>
                            <span className="LP_small_thin">
                                Yaarn Box Max is optimized so you can easily and quickly do all your
                                standard and hybrid research with drag and drop tools. Simply drop
                                the question type and use automated methods such as Segmentation analysis,
                                Conjoint, MaxDiff, TURF, and much more.
                                After you have defined your research question and goals. You can easily understand
                                what customers think of your latest product or brand.
                            </span>
                        </div>
                    </div>
                    <div id="LP_DR_3">
                        <div className="LP_DR_txt">
                            <span className="LP_small_thick">DATA MINING</span>
                            <span className="LP_med_thick">Analyze & Visualize data</span>
                            <span className="LP_small_thin">
                                Data visualization is anther form of visual art that stimulates interest and keeps
                                eyes on the data story. When we see a chart, we quicklysee trends and outliers. 
                                If we see something, we internalize it quickly.
                                It's storytelling with a purpose. If you've ever stared at a massive spreadsheet
                                of data and couldn't see a trend, then data visualization is more effective to use.
                            </span>
                            {/* removed */}
                            {/* <div className="LP_buttons"
                            onClick={() => navigate("/signup")}
                            style={{marginTop: "30px", fontSize: "19px", padding: "15px 35px",width:"max-content"}}
                            >
                                Sign Up
                            </div> */}
                        </div>
                    </div>
                    <div className="LP_DR_img" id="LP_DR_4">
                        <img src={cards} />
                    </div>
                    {/* added */}
                    <div className="LP_DR_img" id="LP_DR_6">
                        <img src={illustrate} />
                    </div>
                    <div>
                        <div className="LP_DR_txt" id="LP_DR_5">
                            <span className="LP_small_thick">REPORTING</span>
                            <span className="LP_med_thick">Gain Insight</span>
                            <span className="LP_small_thin">
                               Market research is not complete until the data gives an understanding of 
                               the study. The easy-to-use features on Yaarn Box Max provides quick insights 
                               to data. Live reports are interactive so anyone can explore results.
                            </span>
                            <div className="LP_buttons"
                            onClick={() => navigate("/signup")}
                            style={{marginTop: "50px", fontSize: "19px", padding: "15px 35px",width:"max-content"}}
                            >
                                Sign Up
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DataResearch;