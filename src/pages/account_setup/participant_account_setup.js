import React, { useContext, useEffect, useState } from "react";
import "./account_setup.css";
import image2 from "../../assets/Ellipse 5.png";
import logo from "../../assets/yaarnbox-dark.png";
import { CountryDropdown } from "react-country-region-selector";
import stateCountry from "state-country";
import { toast } from "react-toastify";
import { registerParticipant } from "../../services/userService";
import { UserContext,USER_TOKEN } from "../../context/UserContext";
import { useLocation, useNavigate } from "react-router-dom";
import penciledgeLogo from "../../assets/mobile-logo-penciledge.png";
import insightlicsLogo from "../../assets/Insightlics.svg";

const ParticipantAccountSetup = () => {

    const navigate = useNavigate();
    const {search} = useLocation()
    const {userTokenDetails, userTokenDetailsDispatch} = useContext(UserContext)
    const [ disabled, setDisabled ] = useState(false);

    useEffect(()=>{
        if(!userTokenDetails?.accountType) return navigate("/login")
        else if(userTokenDetails?.accountType==="client") return navigate("/dashboard")
        else if(userTokenDetails?.accountType==="participant") return navigate("/user-dashboard")
    
    },[userTokenDetails?.token&&userTokenDetails?.token])
    
    const [info,setInfo] = useState({
        country:"",
        state:"No State",
    })

    const {
        country,
        state,
    } = info; 

    function returnState() {
        return [...stateCountry.getAllStatesInCountry(country)];
    }

    function handleChange({target:{name,value}}){
        const details = {...info};
        details[name] = value;
        setInfo(details)
    }

    function userMessage(countryState=[],country="") {
        if (countryState.length > 0 && country === "") return "Select State";
        else if (countryState.length === 0 && country === "") return "Select State";
        else if (countryState.length > 0 && country.length > 0)
          return "Select State";
        else return "No State Available Here";
    }

    function handleSubmit(e){
        e.preventDefault();
        const meetId = new URLSearchParams(search).get("meetId");
        console.log(info);
        if(userTokenDetails.token){
            setDisabled(true);
            
            registerParticipant(info,userTokenDetails.token).then(res=>{
                console.log(res)
                userTokenDetailsDispatch({
                    type:USER_TOKEN,
                    payload:res.headers["auth-token"]
                })
                toast.success(res.data)
                setDisabled(false);
                console.log(userTokenDetails)
                if(meetId) return navigate(`/user-dashboard/research/join-meeting?meetId=${meetId}`)
               else return navigate("/user-dashboard")
            }).catch(err=>{
                console.log(err)
                setDisabled(false);
                toast.error(err.response.data)
            })
        }
    }
    
    return (
        <div className="account_setup">
            <div className="account_setup_top">
                <div className="message">
                    {/* <svg width="33" height="33" viewBox="0 0 43 38" fill="none" 
                    xmlns="http://www.w3.org/2000/svg">
                        <path d="M25.7074 36.4105C33.2954 36.4105 37.0904 36.4105 39.4466 33.838C41.8049 31.2677 41.8049 27.1281 41.8049 18.8509C41.8049 10.5738 41.8049 6.43413 39.4466 3.86386C37.0904 1.29138 33.2954 1.29138 25.7074 1.29138H17.6586C10.0706 1.29138 6.27561 1.29138 3.91933 3.86386C1.56103 6.43413 1.56104 10.5738 1.56104 18.8509C1.56104 27.1281 1.56103 31.2677 3.91933 33.838C5.23329 35.2735 6.99396 35.9078 9.60982 36.1866" 
                        fill="#F2F2F2"/>
                        <path d="M25.7074 36.4105C33.2954 36.4105 37.0904 36.4105 39.4466 33.838C41.8049 31.2677 41.8049 27.1281 41.8049 18.8509C41.8049 10.5738 41.8049 6.43413 39.4466 3.86386C37.0904 1.29138 33.2954 1.29138 25.7074 1.29138H17.6586C10.0706 1.29138 6.27561 1.29138 3.91933 3.86386C1.56103 6.43413 1.56104 10.5738 1.56104 18.8509C1.56104 27.1281 1.56103 31.2677 3.91933 33.838C5.23329 35.2735 6.99396 35.9078 9.60982 36.1866" 
                        stroke="#0076F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg> */}
                    <img src={insightlicsLogo} style={{ width: '18rem'}} />                
                </div>
                <div className="avatar">
                    <img src={image2} />
                </div>
            </div>
            <div className="account_setup_fields">
                <div className="account_setup_fields_contents">
                    <h1>Complete your setup</h1>
                    <form onSubmit={handleSubmit}>
                        <div className="input_field">
                            <label>Gender</label>
                            <div className="input" style={{background: "none", padding:"0px", border: "none" }}>
                                <select className="select" name="gender" defaultValue={"default"} onChange={handleChange} required>
                                    <option value={"default"} disabled>Select gender</option>
                                    <option value={"Male"}>Male</option>
                                    <option value={"Female"}>Female</option>
                                    <option value={"Prefer not to say"}>Prefer not to say</option>
                                </select>
                            </div>
                        </div>
                        <div className="input_field">
                            <label>Age Group</label>
                            <div className="input" style={{background: "none", padding:"0px", border: "none" }}>
                                <select className="select" name="ageGroup" defaultValue={"default"} onChange={handleChange} required>
                                    <option value={"default"} disabled>Select age group</option>
                                    <option value={"36 and Above"}>36 and Above</option>
                                    <option value={"31-35"}>31-35</option>
                                    <option value={"25-30"}>25-30</option>
                                    <option value={"19-24"}>19-24</option>
                                    <option value={"Below 18"}>Below 18</option>
                                </select>
                            </div>
                        </div>
                        <div className="input_field">
                            <label>Language</label>
                            <div className="input" style={{background: "none", padding:"0px", border: "none" }}>
                                <select className="select" name="language" defaultValue={"default"} onChange={handleChange} required>
                                    <option value={"default"} disabled>Select language</option>
                                    <option value={"English"}>English</option>
                                    <option value={"Yoruba"}>Yoruba</option>
                                    <option value={"Igbo"}>Igbo</option>
                                    <option value={"Hausa"}>Hausa</option>
                                    <option value={"Pidgin"}>Pidgin</option>
                                </select>
                            </div>
                        </div>
                        <div className="input_field">
                            <label>Location</label>
                            <div className="input" 
                            style={{background: "none", padding:"0px", border: "none"}}>
                                 <CountryDropdown
              value={country}
              className="country"
              onChange={
                (val) =>
              setInfo({ ...info, country: val })}
              required
            />
                            </div>
                        </div>
                        <div className="input_field">
                            <label>Your State</label>
                            <div className="input" 
                            style={{background: "none", padding:"0px", border: "none"}}>
                                <select className="select" name="state" value={state} onChange={handleChange} required>
                                        <option>{userMessage(returnState(),country)}</option>
                                    {returnState().map((data,key)=>(
                                        <option key={key} value={data.name}>{data.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="input_field">
                            <label>Your Industry</label>
                            <div className="input" style={{background: "none", padding:"0px", border: "none" }}>
                                <select className="select" name="industry" defaultValue={"default"} onChange={handleChange} required>
                                    <option value={"default"} disabled>Select your industry</option>
                                    <option value={"Industrial and Consumer Goods"}>Industrial and Consumer Goods</option>
                                    <option value={"Technology, Media, and Telecommunication"}>Technology, Media, and Telecommunication</option>
                                    <option value={"Healthcare & Pharmaceuticals"}>Healthcare &#38; Pharmaceuticals</option>
                                    <option value={"Power & Utilities"}>Power &#38; Utilities</option>
                                    <option value={"Financial Services"}>Financial Services</option>
                                    <option value={"Agriculture"}>Agriculture</option>
                                    <option value={"Oil & Gas"}>Oil &#38; Gas</option>
                                </select>
                            </div>
                        </div>
                        <div className="account_setup_button">
                            <input type="submit" title="Finish" disabled={disabled} value={"Finish"} />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default ParticipantAccountSetup;
