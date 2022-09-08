import React, { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import ParticipateResearch from "./Participate/researchParticipate";
// import "../dashboard.css";
import "./Research.css";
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
                            path="/participate" 
                            element={<ParticipateResearch />} 
                        />
                    </Routes>
                {/* </div>
            </div> */}
        </div>
    )
}

export default Research;