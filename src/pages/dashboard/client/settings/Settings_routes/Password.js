import React, { useState } from "react";
import Button from "../../../../../components/Button/Button";
import "./Settings_routes.css";

const Password = () => {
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
        <div className="Password">
            <div className="Settings_form">
                <div className="Settings_input">
                    <span className="Settings_label">Your New Password</span>
                    <input 
                    placeholder="Enter New Password" 
                    onChange={(e) => handleChange("password", e.target.value)}
                    required
                    />
                </div>
                <div className="Settings_input">
                    <span className="Settings_label">Confirm Your New Password</span>
                    <input 
                    placeholder="Confirm Password" 
                    onChange={(e) => handleChange("confirm_password", e.target.value)}
                    required
                    />
                </div>
                <div className="Settings_button">
                    <Button 
                    text={"Update"} 
                    handleButtonClick={handleButtonClick} 
                    />
                </div>
            </div>
            
        </div>
    )
}

export default Password;