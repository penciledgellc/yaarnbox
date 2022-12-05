import React, { useState, useContext } from "react";
import Button from "../../../../../components/Button/Button";
import "./Settings_routes.css";
import { UserContext } from "../../../../../context/UserContext";
import { createAdminUser, updatePassword} from "../../../../../services/adminService";
import { toast } from "react-toastify";
import ClientDashboardLayout from "../../../../../components/client/ClientDashboardLayout";
import {saveAs} from "file-saver"

const CreateAdmin = () => {
    const [details,setDetails] = useState({
        name:"",
        email:"",
        password:""
    })
    const [loading, setLoading] = useState(false)
    const { userTokenDetails } = useContext(UserContext)

    const handleChange = (name, value) => {
        setDetails({
            ...details,
            [name]: value
        })
    }

    const handleButtonClick = () => {
        setLoading(true)

        if (!details.password || !details.email || !details.name) {
            setLoading(false)
            return toast.error('All fields are required!')
        }
        if (userTokenDetails?.token) {
            createAdminUser(userTokenDetails?.token,
             details)
                .then(res => {
                    console.log(res)
                    const url = window.URL.createObjectURL(new Blob([`name:${details.name}\nemail:${details.email}\npassword:${details.password}`]));
                    const link = document.createElement('a');
                    link.href = url;
                    link.setAttribute('download', `${details.email}-admin-details.txt`);
                    document.body.appendChild(link);
                    link.click();
                    setDetails({
                        name:"",
        email:"",
        password:""
                    })
                    setLoading(false)
                    toast.success(res.data)
                }).catch(err => {
                    console.log(err)
                    setLoading(false)
                    toast.error(err.response.data)
                })
        }
    }


    return (
        <div className="Password">
            <div className="Settings_form">
                <div className="Settings_input">
                    <span className="Settings_label">Enter user name</span>
                    <input
                        type="text"
                        value={details.name}
                        placeholder="Name"
                        onChange={(e) => handleChange("name", e.target.value)}
                        required
                    />
                </div>
                <div className="Settings_input">
                    <span className="Settings_label">Enter user email</span>
                    <input
                        type="email"
                        value={details.email}
                        placeholder="Email"
                        onChange={(e) => handleChange("email", e.target.value)}
                        required
                    />
                </div>
                <div className="Settings_input">
                    <span className="Settings_label">Enter user password</span>
                    <input
                        type="password"
                        value={details.password}
                        placeholder="Password"
                        onChange={(e) => handleChange("password", e.target.value)}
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

export default CreateAdmin;