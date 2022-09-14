import React, { useState } from "react";
import "./Index.css";
import Header from "../../layout/header/header";
import { Routes, Route } from "react-router-dom";
import UserSidebar from "../../layout/sidebar/userSidebar";
import UserDashboardHome from "./Dashboard/user_dashboard_home";
import Wallet from "./Wallet/Wallet";
import Research from "./Research/Research";
import Settings from "./Settings/Settings";

const UserDashboard = () => {
    
    const [full, setFull] = useState(false);
    const toggleSidebar = () => {
        setFull(!full);
    }

    return (
        <div className="user_dashboard">
            <Header toggleSidebar={toggleSidebar} full={full} />
            <div className="user_dashboard_contents">
                <UserSidebar full={full} />
                <Routes>
                    <Route path="/" element={<UserDashboardHome full={full} />}>
                        <Route path="join/:projectId" element={<UserDashboardHome full={full} />} />
                    </Route>
                    <Route path="wallet" element={<Wallet full={full} />}  />
                    <Route path="research/*" element={<Research full={full} />}  />
                    <Route path="settings/*" element={<Settings/>}/>
                </Routes>
            </div>         
        </div>
    )
}

export default UserDashboard;