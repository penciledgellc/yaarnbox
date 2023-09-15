import React, { useCallback, useContext, useEffect, useState } from "react";
import "../email_verification/email_verification.css";
import Button from "../../components/Button/Button";
import image from "../../assets/Ellipse 4.png";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useLocation } from "react-router-dom";
import image2 from "../../assets/Ellipse 5.png";
import { resetPassword, verifyAccount } from "../../services/userService";
import { toast } from "react-toastify";
import logo from "../../assets/yaarnbox-dark.png";
import { UserContext,USER_TOKEN } from "../../context/UserContext";
import { IoMdArrowBack } from 'react-icons/io';
import penciledgeLogo from "../../assets/mobile-logo-penciledge.png";
import insightlicsLogo from "../../assets/Insightlics.svg";

const ForgotPassword = () => {
const [detail,setDetails] = useState("")
const {state,search} = useLocation()
const navigate = useNavigate()
const { verificationCode } = useParams();
    
const {userTokenDetailsDispatch} = useContext(UserContext)

const resetToken = new URLSearchParams(search).get("token");
const userId = new URLSearchParams(search).get("user")

useEffect(()=>{

},[])

function handleBtn__1(){
if(!detail && !resetToken && !userId) return toast.info("Enter your email address!")
resetPassword(detail,"emailOnly").then(res=>{
    console.log(res)
    toast.success(res.data)
    setDetails('')
}).catch(err=>{
    console.log(err)
    toast.error(err.response.data)
})
}

function handleBtn__2(){
if(!detail && resetToken && userId ) return toast.info('Enter new password!')
resetPassword(detail,"password&Token",resetToken).then(res=>{
    toast.success(res.data)
    setDetails('')
    navigate("/login")
}).catch(err=>{
    toast.error(err.response.data)
})
}


    return (
        <div className="email">
            <div className="email_top">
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
            <div className="email_contents">
                <Link to={-1} style={{ width: "500px", margin: "0 auto"}}>
                    <IoMdArrowBack />
                    <span>Go back</span>
                </Link>
               {!resetToken&&!userId&&<div className="email_main">
                    <h1>Forgot Password</h1>
                    <br/>
                    <span>
                     Enter your email to reset passsword.
                    </span>
                    <div className="email_main_contents">
                        <input placeholder="Enter your email" type="text" value={detail} onChange={(e)=>setDetails(e.target.value)}/>
                    </div>
                    <div className="email_button">
                        <Button text="Reset" handleButtonClick={handleBtn__1}/>
                    </div>
                </div>}

                {resetToken&&userId&&<div className="email_main">
                    <h1>Enter new password</h1>
                    <br/>
                    {/* <span>
                     Enter your email to request token.
                    </span> */}
                    <div className="email_main_contents">
                        <input placeholder="Enter password" type="text" value={detail} onChange={(e)=>setDetails(e.target.value)}/>
                    </div>
                    <div className="email_button">
                        <Button text="Reset" handleButtonClick={handleBtn__2}/>
                    </div>
                </div>}

                {/* <div className="email_base">
                    <span>Can't find it?</span>
                    <Link to="#" className="email_route">Resend</Link>
                </div> */}
            </div>
        </div>
    )
}

export default ForgotPassword;