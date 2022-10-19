import React, { useContext, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import General from "./Settings_routes/General";
import Password from "./Settings_routes/Password";
import Billing from "./Settings_routes/Billing";
import BreadCrumb from "../../../../components/Breadcrumb/Breadcrumb2";
import Button from "../../../../components/Button/Button";
import "./Settings.css";
import ClientDashboardLayout from "../../../../components/client/ClientDashboardLayout";
import SubAccount from "./Settings_routes/SubAccount";
import { UserContext } from "../../../../context/UserContext";

const ClientSettings = ({ full }) => {

    const [settingsData, setSettingsData] = useState({});
    const [selected, setSelected] = useState("general");
    const {userTokenDetails} = useContext(UserContext)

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
        <div className={`Settings${full?"":"_full"}`}>
            <div className="Settings_wrapper">
                <div className="Settings_content">
                    <div className="Settings_breadcrumb">
                        <BreadCrumb lists={["Settings"]} />
                    </div>
                    <div className="Settings_main">
                        <h1>Settings</h1>
                        <span className="big">Update profile information and billing details</span>
                        <div className="Settings_main_wrapper">
                            <div className="Settings_main_content">
                                <div className="Settings_routes">
                                    <Link to=""
                                    style={{textDecoration: "none"}}
                                    onClick={() => setSelected("general")}
                                    className={`Settings_route-1${selected=="general"}`}>
                                        General
                                    </Link>
                                    <Link to="password" 
                                    style={{textDecoration: "none"}}
                                    onClick={() => setSelected("password")}
                                    className={`Settings_route${selected=="password"}`}>
                                        Password
                                    </Link>
                                    {!userTokenDetails?.user&&
                                        <>
                                    <Link to="billing"
                                    style={{textDecoration: "none"}}
                                    onClick={() => setSelected("billing")}
                                    className={`Settings_route${selected=="billing"}`}>
                                        Billing
                                    </Link>
                                    <Link to="sub-account"
                                    style={{textDecoration: "none"}}
                                    onClick={() => setSelected("sub-account")}
                                    className={`Settings_route${selected==="sub-account"}`}>
                                     Create Admin
                                    </Link></>}
                                </div>
                                <div className="Settings_routes_content">
                                    <Routes>
                                        <Route path="/" 
                                        element={<General />} 
                                        />
                                        <Route path="/password" 
                                        element={<Password />} 
                                        />
                                        <Route path="/billing" 
                                        element={<Billing />} 
                                        />
                                         <Route path="/sub-account" 
                                        element={<SubAccount />} 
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

export default ClientSettings;