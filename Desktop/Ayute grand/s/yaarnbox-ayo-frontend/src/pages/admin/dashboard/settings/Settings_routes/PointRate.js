import React, { useState, useContext, useEffect } from "react";
import Button from "../../../../../components/Button/Button";
import "./Settings_routes.css";
import { UserContext } from "../../../../../context/UserContext";
import { createAdminUser, getPointRate, updatePassword, updatePointRate} from "../../../../../services/adminService";
import { toast } from "react-toastify";
import ClientDashboardLayout from "../../../../../components/client/ClientDashboardLayout";
import {saveAs} from "file-saver"

const PointRate = () => {
    const [pointRate,setPointRate] = useState({
        new:0,
        old:0,
    })
    const [loading, setLoading] = useState(false)
    const { userTokenDetails } = useContext(UserContext)

    const handleChange = (name, value) => {
        setPointRate({
            ...pointRate,
            [name]: value
        })
    }

    useEffect(()=>{
        if(pointRate.old===0 && userTokenDetails?.token){
getPointRate(userTokenDetails.token)
.then(res=>{
    console.log(res.data)
    setPointRate({...pointRate,old:res.data.rate})
})
.catch(err=>toast.error(err.response.data))
        }
    },[])

    const handleButtonClick = () => {
        setLoading(true)

        if (!pointRate.new) {
            setLoading(false)
            return toast.error('Enter new rate')
        }

        if (userTokenDetails?.token) {
            updatePointRate(userTokenDetails?.token,
             {point_rate:pointRate.new})
                .then(res => {
                    console.log(res)
                    setPointRate({
                      old:res.data.rate,
                      new:0,
                    })
                    setLoading(false)
                    toast.success('Successfully updated the point rate!')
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
                    <h3 className="Settings_label">Current Point Rate - &#8358;{pointRate.old}</h3>
                    <input
                        type="number"
                        value={pointRate.name}
                        placeholder="Enter new rate"
                        onChange={(e) => handleChange("new", e.target.value)}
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

export default PointRate;