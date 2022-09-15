import React, { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import ParticipateResearch from "./Participate/researchParticipate";
import JoinMeeting from "./JoinMeeting/joinMeeting";
// import "../dashboard.css";
import "./Research.css";
import VC from "./videoConferencing/VC";
// import ResearchParticipate from "./ResearchHome/ResearchParticipate";
import ResearchView from "./ViewResearch/viewResearch";
// import Views from "./View/View";


const Research = ({ full }) => {

    return (
        <div className={full ? "Research" : "Research_full"}>
            {/* <div className="Research_wrapper">
                <div className="Research_content"> */}
                    <Routes>
                        <Route 
                            path="/" 
                            element={<ResearchView />} 
                        />
                        <Route 
                            path="/quantitative" 
                            element={<ParticipateResearch />} 
                        />
                        <Route 
                            path="/qualitative" 
                            element={<JoinMeeting />} 
                        />
                        <Route 
                            path="/meeting" 
                            element={<VC />} 
                        />
                    </Routes>
                {/* </div>
            </div> */}
        </div>
    )
}

export default Research;