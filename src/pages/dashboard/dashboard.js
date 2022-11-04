import React, { useEffect, useState, useContext } from "react";
import "./dashboard.css";
import Header from "../../layout/header/header";
import { Routes, Route, useNavigate } from "react-router-dom";
import Sidebar from "../../layout/sidebar/sidebar";
import DashboardHome from "./client/home/DashboardHome";
import ClientProjects from "./client/projects/projects";
import { UserContext } from "../../context/UserContext";
import ClientSettings from "./client/settings/Settings";
import ClientAnalytics from "./client/analytics/Analytics";
import { ProjectsContextProvider } from "../../context/ProjectsContext";
// import Modal from "react-modal";
// Modal.setAppElement("#root");

const Dashboard = () => {
    
    const [full, setFull] = useState(false);
    const toggleSidebar = () => {
        setFull(!full);
    }

    const navigate = useNavigate()
    const {userTokenDetails} = useContext(UserContext)

    useEffect(()=>{
if(userTokenDetails?.accountType==="new"|| userTokenDetails?.accountType==="participant" || !userTokenDetails?.accountConfigured) return navigate("/login")
    },[])
    
    
    return (
        <div className="dashboard">
            <Header toggleSidebar={toggleSidebar} full={full} />
            <div className="dashboard_contents">
                <Sidebar full={full} />
                <Routes>
                    <Route path="/" element={
                        <ProjectsContextProvider>
                            <DashboardHome full={full}/>
                        </ProjectsContextProvider>}
                    />
                    <Route path="/projects/*" element={
                        <ProjectsContextProvider>
                            <ClientProjects full={full}/>
                        </ProjectsContextProvider>}
                    />
                    <Route path="/analytics/*" element={<ClientAnalytics full={full} />} />
                    {/* <Route path="/meeting" element={<VC />} /> */}
                    <Route path="/settings/*" element={<ClientSettings full={full} />} />
                </Routes>
            </div>         
        </div>
    )
}

export default Dashboard;