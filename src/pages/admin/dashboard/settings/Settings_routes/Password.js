import React, { useState, useContext } from "react";
import Button from "../../../../../components/Button/Button";
import "./Settings_routes.css";
import { UserContext } from "../../../../../context/UserContext";
import { editUserPassword } from "../../../../../services/userService";
import { toast } from "react-toastify";
import ClientDashboardLayout from "../../../../../components/client/ClientDashboardLayout";

const AdminPasswordSettings = () => {
    const [settingsData, setSettingsData] = useState({ new_password: "", current_password: "", confirm_new_password: "" });
    const [selected, setSelected] = useState("general");
    const [loading, setLoading] = useState(false)
    const { userTokenDetails } = useContext(UserContext)

    const handleChange = (name, value) => {
        setSettingsData({
            ...settingsData,
            [name]: value
        })
    }

    const handleButtonClick = () => {
        setLoading(true)
        if (settingsData.confirm_new_password !== settingsData.new_password) {
            setLoading(false)
            return toast.error('Passwords not match!')
        }

        if (!settingsData.confirm_new_password || !settingsData.current_password || !settingsData.new_password) {
            setLoading(false)
            return toast.error('All fields are required!')
        }
        if (userTokenDetails?.token) {
            editUserPassword(userTokenDetails?.token,
                { newPassword: settingsData.new_password, oldPassword: settingsData.current_password },
                "participant")
                .then(res => {
                    setSettingsData({
                        current_password: "",
                        confirm_new_password: "",
                        new_password: ""
                    })
                    setLoading(false)
                    toast.success(res.data)
                }).catch(err => {
                    setLoading(false)
                    toast.error(err.response.data)
                })
        }
    }


    return (
        <div className="Password">
            <div className="Settings_form">
                <div className="Settings_input">
                    <span className="Settings_label">Enter Current Password</span>
                    <input
                        type="password"
                        value={settingsData.current_password}
                        placeholder="Enter Current Password"
                        onChange={(e) => handleChange("current_password", e.target.value)}
                        required
                    />
                </div>
                <div className="Settings_input">
                    <span className="Settings_label">Your New Password</span>
                    <input
                        type="password"
                        value={settingsData.new_password}
                        placeholder="Enter New Password"
                        onChange={(e) => handleChange("new_password", e.target.value)}
                        required
                    />
                </div>
                <div className="Settings_input">
                    <span className="Settings_label">Confirm New Password</span>
                    <input
                        type="password"
                        value={settingsData.confirm_new_password}
                        placeholder="Confirm Password"
                        onChange={(e) => handleChange("confirm_new_password", e.target.value)}
                        required
                    />
                </div>
                <div className="Settings_button">
                    <Button
                        text={loading ? "Please wait..." : "Update"}
                        handleButtonClick={handleButtonClick}
                    />
                </div>
            </div>

        </div>
    )
}

export default AdminPasswordSettings;