import React from "react";
import { Routes, Route } from "react-router-dom";
import "../projects/projects.css";
import ReportsView from "./reports_view/ReportsView";
import CreateReport from "../create_report/createReport";
import SingleReportView from "./single_report_view/SingleReportView";


const ClientReports = ({ full }) => {

    return (
        <div className={full ? "projects" : "projects_full"}>
            <Routes>
                <Route 
                path="/" 
                element={<ReportsView />} 
                />
                <Route 
                path="/create/*" 
                element={<CreateReport />} 
                />
                <Route
                path="/:id"
                element={<SingleReportView />}
                />
            </Routes>
        </div>
    )
}

export default ClientReports;