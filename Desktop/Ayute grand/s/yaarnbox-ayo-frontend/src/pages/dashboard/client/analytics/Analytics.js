import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import ClientDashboardLayout from "../../../../components/client/ClientDashboardLayout";
import "../../dashboard.css";
import "./Analytics.css";
import ClientAnalyticsHome from "./Routes/analyticsHome/analyticsHome";

const ClientAnalytics = ({ full }) => {

    return (
        <ClientDashboardLayout>
        <div className={full ? "analytics" : "analytics_full"}>
            <Routes>
                <Route 
                path="/*" 
                element={<ClientAnalyticsHome />} 
                />
                {/* <Route 
                path="/create/*" 
                element={<CreateProject />} 
                /> */}
            </Routes>
        </div>
        </ClientDashboardLayout>
    )
}

export default ClientAnalytics;