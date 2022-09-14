import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import "../dashboard.css";
import "./Analytics.css";
import AnalyticsHome from "./Routes/analyticsHome/analyticsHome";

const Analytics = ({ full }) => {

    return (
        <div className={full ? "analytics" : "analytics_full"}>
            <Routes>
                <Route 
                path="/" 
                element={<AnalyticsHome />} 
                />
                {/* <Route 
                path="/create/*" 
                element={<CreateProject />} 
                /> */}
            </Routes>
        </div>
    )
}

export default Analytics;