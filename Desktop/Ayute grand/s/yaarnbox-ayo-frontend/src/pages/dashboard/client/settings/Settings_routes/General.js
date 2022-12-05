import React, { useState } from "react";
import { useEffect } from "react";
import { useContext } from "react";
import { toast } from "react-toastify";
import Button from "../../../../../components/Button/Button";
import { UserContext, USER_PROFILE } from "../../../../../context/UserContext";
import { editUserImage, editUserProfile } from "../../../../../services/userService";
import "./Settings_routes.css";

const General = () => {

    const {userTokenDetails,user,userDispatch} = useContext(UserContext)
    const [image, setImage] = useState(null);
    const [loading,setLoading] =useState(false)
    const [settingsData, setSettingsData] = useState({   companyName:"",
    companyType:"",
    userRole:"",
    email:""});
    const [selected, setSelected] = useState("general");    
    // const [details,setDetails] = useState({
     
    // })


    useEffect(()=>{
if(user?.user?.email?.length>1){
setSettingsData({
    companyName:user.companyName,
    companyType:user.companyType,
    userRole:user.userRole,
    email:user.user.email
})
}
    },[user?.user?.email])

    const handleChange = (name, value) => {
        setSettingsData({
            ...settingsData,
            [name]: value
        })
    }

    const handleButtonClick = () => {
        setLoading(true)
       if(!settingsData.companyName || !settingsData.companyType || !settingsData.email || !settingsData.userRole){
       setLoading(false)
        return toast.info("Empty fields aren't allowed!")}
        else{
            if(userTokenDetails?.token){
            editUserProfile(userTokenDetails?.token,userTokenDetails?.accountType,!userTokenDetails?.user
                ? settingsData
                : {...settingsData,subUser:userTokenDetails?.user}).then(res=>{
                console.log(res)
                setLoading(false)
                toast.success("Updated details successfully!")
                userDispatch({
                    type:USER_PROFILE,
                    payload:res.data
                })
            }).catch(err=>{
                console.log(err)
                setLoading(false)
                toast.error(err.response.data)
            })
        }

        }
    }

    const handleImg = (e) => {
        const img = e.target.files[0];
        setImage(img)
        handleChange("profile_pic", img)
        if(userTokenDetails?.token){
            const formData = new FormData()
            formData.append('image',img) 
        editUserImage(userTokenDetails.token,
            userTokenDetails.accountType,formData).then(res=>{
                console.log(user)
                toast.success("Successfully updated profile!")
                userDispatch({
                    type:USER_PROFILE,
                    payload:res.data
                })
            }).catch(err=>{
                console.log(err)
                toast.error("Something went wrong!")
            })
    }}


    return (
        <div className="General">
            <div className="Profile_pic">
                {image || user?.image ? 
                    <div className="img">
                    <img src={image?URL.createObjectURL(image):user?.image&&user?.image} alt=""/>
                    </div> :
                    <label htmlFor="input" className="relative_label">
                        <span>Change Logo</span>
                    </label>
                }
                <label htmlFor="input2" className="absolute_label">
                    <svg width="20" height="20" viewBox="0 0 24 24" 
                    fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 7H6C5.46957 7 4.96086 7.21071 4.58579 7.58579C4.21071 7.96086 4 8.46957 4 9V18C4 18.5304 4.21071 19.0391 4.58579 19.4142C4.96086 19.7893 5.46957 20 6 20H15C15.5304 20 16.0391 19.7893 16.4142 19.4142C16.7893 19.0391 17 18.5304 17 18V15" 
                        stroke="#2F80ED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M9 15H12L20.5 6.49998C20.8978 6.10216 21.1213 5.56259 21.1213 4.99998C21.1213 4.43737 20.8978 3.89781 20.5 3.49998C20.1022 3.10216 19.5626 2.87866 19 2.87866C18.4374 2.87866 17.8978 3.10216 17.5 3.49998L9 12V15Z" 
                        stroke="#2F80ED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M16 5L19 8" stroke="#2F80ED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </label>
                <input type="file" id="input" onChange={(e) => handleImg(e)}/> 
                <input type="file" id="input2" onChange={(e) => handleImg(e)}/>  
            </div>

            <div className="Settings_form">
                <div className="Settings_input">
                    <span className="Settings_label">Your Company Name</span>
                    <input 
                    placeholder="xyz company" 
                    value={settingsData.companyName}
                    disabled={loading&&loading||userTokenDetails?.user&&true}
                    onChange={(e) => handleChange("companyName", e.target.value)}
                    required
                    />
                </div>
                <div className="Settings_input">
                    <span className="Settings_label">Your Industry</span>
                    <input 
                   value={settingsData.companyType}
                    placeholder="Marketing" 
                    disabled={loading&&loading||userTokenDetails?.user&&true}
                    onChange={(e) => handleChange("companyType", e.target.value)}
                    />
                </div>
              {!userTokenDetails?.user&&<div className="Settings_input">
                    <span className="Settings_label">Your Job/Role</span>
                    <input 
                    value={settingsData.userRole}
                    placeholder="Chief Executive Officer"
                    disabled={loading&&loading||userTokenDetails?.user&&true} 
                    onChange={(e) => handleChange("userRole", e.target.value)}
                    />
                </div>}
                <div className="Settings_input">
                    <span className="Settings_label">Email</span>
                    <input 
                 value={settingsData.email}
                    placeholder="abc@xyz.com" 
                    // disabled={loading&&loading||userTokenDetails?.user&&true}
                    onChange={(e) => handleChange("email", e.target.value)}
                    />
                </div>
                <div className="Settings_button">
                    <Button 
                   disabled={loading}
                    text={loading?"Please wait...":"Update"} 
                    handleButtonClick={handleButtonClick} 
                    />
                </div>
            </div>
            
        </div>
    )
}

export default General;