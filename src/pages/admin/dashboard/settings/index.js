import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import General from "./Settings_routes/General";
import AdminPasswordSettings from "./Settings_routes/Password";
// import Billing from "./Settings_routes/Billing";
import BreadCrumb from "../../../../components/Breadcrumb/Breadcrumb2";
import "./Settings.css";
import ClientDashboardLayout from "../../../../components/client/ClientDashboardLayout";
import CreateAdmin from "./Settings_routes/CreateAdmin";
import PointRate from "./Settings_routes/PointRate";

const AdminSettings = ({ full }) => {

    const [settingsData, setSettingsData] = useState({});
    const [selected, setSelected] = useState("general");

    const handleChange = (name, value) => {
        setSettingsData({
            ...settingsData,
            [name]: value
        })
    }

    const handleButtonClick = () => {
        return;
    }

    return (
        <ClientDashboardLayout>
            <div className={`Settings${full ? "" : "_full"}`}>
                <div className="Settings_wrapper">
                    <div className="Settings_content">
                        <div className="Settings_breadcrumb">
                            <BreadCrumb lists={["Settings"]} />
                        </div>
                        <div className="Settings_main">
                            <h1 className="big_h1">Settings</h1>
                            <span className="big_span">Update profile information and billing details</span>
                            <div className="Settings_main_wrapper">
                                <div className="Settings_main_content">
                                    <div className="Settings_routes">
                                        <Link to=""
                                            style={{ textDecoration: "none" }}
                                            onClick={() => setSelected("general")}
                                            className={`Settings_route-1${selected == "general"}`}>
                                            General
                                        </Link>
                                        <Link to="password"
                                            style={{ textDecoration: "none" }}
                                            onClick={() => setSelected("password")}
                                            className={`Settings_route${selected == "password"}`}>
                                            Password
                                        </Link>
                                        <Link to="create-admin"
                                    style={{textDecoration: "none"}}
                                    onClick={() => setSelected("create-admin")}
                                    className={`Settings_route${selected=="create-admin"}`}>
                                        Create Admin
                                    </Link>
                                        <Link to="point-rate"
                                    style={{textDecoration: "none"}}
                                    onClick={() => setSelected("point-rate")}
                                    className={`Settings_route${selected=="point-rate"}`}>
                                        Point Rate
                                    </Link>
                                    </div>
                                    <div className="Settings_routes_content">
                                        <Routes>
                                            <Route path="/"
                                                element={<General />}
                                            />
                                            <Route path="/password"
                                                element={<AdminPasswordSettings />}
                                            />
                                            <Route path="/create-admin" 
                                        element={<CreateAdmin />} 
                                        />
                                          <Route path="/point-rate" 
                                        element={<PointRate/>} 
                                        />
                                        </Routes>
                                        {/* <div className="Settings_button_div">
                                        {!window.location.pathname.includes("billing") &&
                                            <div className="Settings_button">
                                                <Button 
                                                text={"Update"} 
                                                handleButtonClick={handleButtonClick} 
                                                />
                                            </div>
                                        }
                                    </div> */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ClientDashboardLayout>
    )
}

export default AdminSettings;