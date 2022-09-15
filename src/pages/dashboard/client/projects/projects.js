import React, { useState, useEffect } from "react";
import ProgressSidebar from "../../../../layout/progress_sidebar/progress_sidebar";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import "../../../../components/client/ClientDashboardLayout.css";
import "./projects.css";
import "../../dashboard.css";
import Views from "./View/View";
import CreateProject from "./create_projects/create_project";
import ProjectsView from "./projects_view/Projects";
import VC from "../../videoConferencing/VC";
import QualView from "./Qualitative_view/qualView";
import ClientDashboardLayout from "../../../../components/client/ClientDashboardLayout";


const ClientProjects = ({ full }) => {

    const [state, setState] = useState({});
    const [viewProgress, setViewProgress] = useState(false);
    const toggleProgressView = () => {
        setViewProgress(!viewProgress);
    }
    const location = useLocation();

    useEffect(() => {

        if (location.pathname === "/client/dashboard/projects" || location.pathname === "/client/dashboard/projects/") return setViewProgress(false);

        setViewProgress(true);

    }, [location])

    return (
        <ClientDashboardLayout>
        <div className={full ? "projects" : "projects_full"}>
            <Routes>
                <Route 
                path="/" 
                element={<ProjectsView />} 
                />
                <Route 
                path="/create/*" 
                element={<CreateProject />} 
                />
                <Route
                path="/quantitative-view/*"
                element={<Views />}
                />
                <Route
                path="/qualitative-view/*"
                element={<QualView />}
                />
                <Route
                path="/video-conference"
                element={<VC />}
                />
            </Routes>
        </div>
        </ClientDashboardLayout>
    )
}

export default ClientProjects;