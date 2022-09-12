import React, { useState } from "react";
// import "../ResearchHome/ResearchParticipate.css";
import "./researchParticipate.css";
import BreadCrumb from "../../../../components/Breadcrumb/Breadcrumb2";
import check from "../../../../assets/Checkmark.png";
// import "../../Research/ResearchParticipate.css";
// import { useDeferredValue } from "react";

const ParticipateResearch = () => {

    const [id, setId] = useState(0);
    const routes = ["Survey","Polls","Trivia","Questionaire"];

    const handleClicked = (val) => {
        setId(val);
    }

    return (
        <div className="research participant">
            <div className="research_wrapper">
                <div className="research_content">
                    <div className="projects_breadcrumb">
                        <BreadCrumb lists={["Research"]} />
                    </div>
                    <h1>Dano Vs Peak</h1>
                    <span className="research_big" style={{marginTop: "5px"}}>
                        Participate in the ongoing research
                    </span>
                    <div className="researches">
                        <div className="researches_content">
                            <div className="research_field">
                                <span className="researches_top">
                                    <span className="research_big">Research Goal</span>
                                    <span>
                                        <svg width="25" height="25" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M14.5 0C6.49263 0 0 6.49263 0 14.5C0 22.5074 6.49263 29 14.5 29C22.5074 29 29 22.5074 29 14.5C29 6.49263 22.5074 0 14.5 0ZM14.5 26.5402C7.85201 26.5402 2.45982 21.148 2.45982 14.5C2.45982 7.85201 7.85201 2.45982 14.5 2.45982C21.148 2.45982 26.5402 7.85201 26.5402 14.5C26.5402 21.148 21.148 26.5402 14.5 26.5402Z" fill="#b9b9b9"/>
                                        <path d="M20.1549 18.5976L15.5395 15.2606V7.25002C15.5395 7.10761 15.423 6.99109 15.2806 6.99109H13.7238C13.5814 6.99109 13.4648 7.10761 13.4648 7.25002V16.1636C13.4648 16.2478 13.5037 16.3255 13.5717 16.374L18.925 20.2774C19.0415 20.3615 19.2033 20.3356 19.2875 20.2223L20.2132 18.9601C20.2973 18.8403 20.2714 18.6785 20.1549 18.5976Z" fill="#b9b9b9"/>
                                        </svg>
                                        <span className="research_big">Time left : 2hrs</span>
                                    </span>
                                </span>
                                <div className="research_field_box">
                                    {/* <span> */}
                                        This research is for qualitative analysis of both brands.
                                        This research is for qualitative analysis of both brands.
                                        This research is for qualitative analysis of both brands.
                                        This research is for qualitative analysis of both brands.
                                        This research is for qualitative analysis of both brands.
                                    {/* </span> */}
                                </div>
                            </div>
                            <div className="research_field" style={{marginTop: "30px"}}>
                                <div className="researches_participate_top">
                                    {routes.map((val, idx) => (
                                        <div className="RP_top_routes" key={idx}
                                        onClick={() => handleClicked(idx)}
                                        style={{
                                            background: idx==id ? "#DDE9F6" : "#F9F9F9", 
                                            color: idx==id ? "#0076F7" : "#7D8083"
                                        }}>
                                            {val}
                                        </div>
                                    ))}
                                </div>
                                <div className="research_tools_div">
                                    <div className="research_tool_img">
                                        <img src={check} />
                                        <span>Survey completed</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ParticipateResearch;