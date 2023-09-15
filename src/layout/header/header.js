import React, { useContext, useEffect, useState } from "react";
import Modal from 'react-modal';
import "./header.css";
import { Link, useNavigate } from "react-router-dom";
import image from "../../assets/Ellipse 5.png";
import { toast } from "react-toastify";
import { LOGOUT_USER, UserContext, USER_PROFILE, yaarnBoxMaxToken } from "../../context/UserContext";
import logo from "../../assets/yaarnbox-dark.png";
import { getNotifications, readNotification } from "../../services/userService";
import { update } from "plotly.js";
import penciledgeLogo from "../../assets/mobile-logo-penciledge.png";
import insightlicsLogo from "../../assets/Insightlics.svg";

const Header = ({ toggleSidebar, full, nonLoggedInUserView }) => {

    const customStyles = {
        content: {
          top: '50%',
          left: '50%',
          right: 'auto',
          bottom: 'auto',
          marginRight: '-50%',
          width:"50%",
          minHeight:"30%",
          transform: 'translate(-50%, -50%)',
          borderRadius: "10px",
          overflowY:"scroll"
        },
        
        overlay: {
          background: "rgba(0, 0, 0, 0.4)",
          position: "fixed",
          zIndex: "1000000"
      },
      };

    Modal.setAppElement('#root');

    const [modalOpen, setModalOpen] = useState(false);
    const [modalProject, setModalProject] = useState({})

    function openModal(val) {
        setModalProject(val)
        setModalOpen(true)
    }
        
    function closeModal() {
        setModalOpen(false);
    }

    const notifications1 = [
        {img: "RW",text:"Did some research work", when: "yesterday"},
        {img: "SW",text:"Did some survey work", when: "yesterday"},
        {img: "RW",text:"Did some research work", when: "yesterday"},
        {img: "SW",text:"Did some survey work", when: "yesterday"},
        {img: "RW",text:"Did some research work", when: "yesterday"},
        {img: "SW",text:"Did some survey work", when: "yesterday"},
        {img: "RW",text:"Did some research work", when: "yesterday"}
    ]

    const [notifications, setNotifications] = useState([])
    const [modalNotification, setModalNotification] = useState({})

    const {userTokenDetailsDispatch,user, userTokenDetails,userDispatch} = useContext(UserContext);
    const navigate = useNavigate();

    const getAllNotifications = async () => {
        const currentNotifications = notifications
        console.log('logging user', user);
        if (!userTokenDetails) return currentNotifications
        const token = localStorage.getItem(yaarnBoxMaxToken);
        if (!token) return currentNotifications
        try {
            const notifications2 = await getNotifications(token, `${userTokenDetails.accountType}s`)
            // console.log('notifications2', notifications2);
            notifications2.data.map(notification => {
                const type = notification.type.split('-')
                notification.img = `${type[0][0].toUpperCase()}${type[1][0].toUpperCase()}`
                notification.text = notification.content
                notification.when = "Just Now"
                // console.log('notify-prev', notification.img);
            })
            return notifications2.data
        } catch (error) {
            console.log(error);
            return currentNotifications
        }
        
    }
    
    useEffect(() => {
        if(userTokenDetails?.accountType==="admin") return;
        getAllNotifications().then(res => {
            console.log('response', res);
            setNotifications(res)
        }).catch(err => console.log(err))
        // console.log('notification-state', notifications);
        // console.log('notification', user);
        // if (!user.user) return
        // const token = localStorage.getItem(yaarnBoxMaxToken);
        // if (!token) return
        // const notifications = await getNotifications(token, user.user.accountType)
        // console.log(notifications);
        // notifications.map(notification => {
        //     const type = notification.type.split('-')
        //     notification.img = `${type[0].toUpperCase()}${type[1].toUpperCase()}`
        //     notification.text = notification.content
        //     notification.when = "Just Now"
        // })
        // setNotifications(notifications)
    }, [])

    const handleNotificationClick = (notification) => {
        setModalNotification(notification)
        if (notification.type === 'research-invite') {
            openModal(notification)
        } 
    }

    const handleAcceptInvite = async (notification) => {
        const token = localStorage.getItem(yaarnBoxMaxToken);
        if (!token) navigate('/user-dashboard/research')
        let res = await readNotification(token, `${userTokenDetails.accountType}s`, notification._id)
        if (res.data.type == 'research-invite') {
            navigate(`/user-dashboard/join/${res.data.projectId}`)
            // navigate('user-dashboard/research')
        }
    }

    const handleLogout = () => {
        localStorage.clear();
        userTokenDetailsDispatch({
            type: LOGOUT_USER,
        })
        userDispatch({
            type:USER_PROFILE,
            payload:{}
        })
        navigate("/login");
        toast.success("Successfully logged out!")
    }

    return (
        <>
            <header>
                <div className="header">
                    <div className="header_left">
                        <div className="message">
                            {/* <svg width="33" height="33" viewBox="0 0 43 38" fill="none" 
                            xmlns="http://www.w3.org/2000/svg">
                                <path d="M25.7074 36.4105C33.2954 36.4105 37.0904 36.4105 39.4466 33.838C41.8049 31.2677 41.8049 27.1281 41.8049 18.8509C41.8049 10.5738 41.8049 6.43413 39.4466 3.86386C37.0904 1.29138 33.2954 1.29138 25.7074 1.29138H17.6586C10.0706 1.29138 6.27561 1.29138 3.91933 3.86386C1.56103 6.43413 1.56104 10.5738 1.56104 18.8509C1.56104 27.1281 1.56103 31.2677 3.91933 33.838C5.23329 35.2735 6.99396 35.9078 9.60982 36.1866" 
                                fill="#F2F2F2"/>
                                <path d="M25.7074 36.4105C33.2954 36.4105 37.0904 36.4105 39.4466 33.838C41.8049 31.2677 41.8049 27.1281 41.8049 18.8509C41.8049 10.5738 41.8049 6.43413 39.4466 3.86386C37.0904 1.29138 33.2954 1.29138 25.7074 1.29138H17.6586C10.0706 1.29138 6.27561 1.29138 3.91933 3.86386C1.56103 6.43413 1.56104 10.5738 1.56104 18.8509C1.56104 27.1281 1.56103 31.2677 3.91933 33.838C5.23329 35.2735 6.99396 35.9078 9.60982 36.1866" 
                                stroke="#0076F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg> */}
                            <img src={insightlicsLogo} style={{ width: '14rem'}} />
                        </div>
                        {!nonLoggedInUserView && <div className="hamburger">
                            {/* style="enable-background:new 0 0 512 512;" */}
                            {!full ?
                                <svg width="25" height="17" viewBox="0 0 28 20" fill="none" 
                                xmlns="http://www.w3.org/2000/svg" onClick={toggleSidebar}>
                                    <rect width="28" height="2" fill="#8E8E8E"/>
                                    <rect y="9" width="28" height="2" fill="#8E8E8E"/>
                                    <rect y="18" width="28" height="2" fill="#8E8E8E"/>
                                </svg> :
                                <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" 
                                fill="black" width="25" height="18" onClick={toggleSidebar}
                                xmlnsXlink="http://www.w3.org/1999/xlink" 
                                style={{color: "black"}} x="0px" y="0px"
                                viewBox="0 0 512 512" xmlSpace="preserve">
                                    <g>
                                        <g>
                                            <path d="M286.17,256L505.752,36.418c8.331-8.331,8.331-21.839,0-30.17c-8.331-8.331-21.839-8.331-30.17,0L256,225.83L36.418,6.248
                                                c-8.331-8.331-21.839-8.331-30.17,0c-8.331,8.331-8.331,21.839,0,30.17L225.83,256L6.248,475.582
                                                c-8.331,8.331-8.331,21.839,0,30.17c8.331,8.331,21.839,8.331,30.17,0L256,286.17l219.582,219.582
                                                c8.331,8.331,21.839,8.331,30.17,0c8.331-8.331,8.331-21.839,0-30.17L286.17,256z"/>
                                        </g>
                                    </g>
                                </svg>
                            }
                        </div>}
                        {/* <div className="header_input">
                            <svg width="25" height="25" viewBox="0 0 34 34" 
                            fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M32 32L24.9168 24.9042M28.8421 15.4211C28.8421 18.9805 27.4281 22.3942 24.9112 24.9112C22.3942 27.4281 18.9805 28.8421 15.4211 28.8421C11.8616 28.8421 8.44787 27.4281 5.93094 24.9112C3.414 22.3942 2 18.9805 2 15.4211C2 11.8616 3.414 8.44787 5.93094 5.93094C8.44787 3.414 11.8616 2 15.4211 2C18.9805 2 22.3942 3.414 24.9112 5.93094C27.4281 8.44787 28.8421 11.8616 28.8421 15.4211V15.4211Z" 
                                stroke="#AAAAAA" strokeWidth="3" strokeLinecap="round"/>
                            </svg>

                            <input placeholder="Search" />
                        </div> */}
                    </div>
                    {!nonLoggedInUserView && <div className="header_right">
{userTokenDetails?.accountType !=="admin"&&<div className="for_notification">
                        <div className="notification"> 
                        {/* onClick={() => setShowNotifications(!showNotifications)}> */}
                            <span>
                                {notifications.length > 99 ? "99+" : notifications.length}
                            </span>
                            <svg width="23" height="25" viewBox="0 0 30 34" 
                            fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0.581339 23.8704L3.82247 17.8865V11.6562C3.82247 5.43575 8.88322 0.375 15.1037 0.375C21.3242 0.375 26.385 5.43575 26.385 11.6562V17.8865L29.6262 23.8703C29.7732 24.1416 29.8472 24.4465 29.8409 24.755C29.8347 25.0635 29.7483 25.3651 29.5904 25.6302C29.4325 25.8954 29.2085 26.1149 28.9402 26.2674C28.6719 26.4198 28.3686 26.5 28.06 26.5H21.6078C21.6258 26.6974 21.6349 26.8955 21.635 27.0938C21.635 28.8259 20.9469 30.4872 19.7221 31.712C18.4972 32.9369 16.836 33.625 15.1038 33.625C13.3716 33.625 11.7103 32.9369 10.4855 31.712C9.26066 30.4872 8.57254 28.8259 8.57254 27.0938C8.57254 26.8934 8.58212 26.6956 8.59978 26.5H2.14758C1.83902 26.5 1.53577 26.4198 1.26752 26.2673C0.999279 26.1148 0.775245 25.8953 0.617368 25.6302C0.459492 25.365 0.373187 25.0635 0.36691 24.755C0.360633 24.4465 0.434599 24.1417 0.581561 23.8704H0.581339ZM10.9475 27.0938C10.947 27.6649 11.0643 28.2301 11.2919 28.7539C11.5196 29.2777 11.8528 29.749 12.2708 30.1383C12.6887 30.5276 13.1824 30.8266 13.721 31.0166C14.2597 31.2067 14.8317 31.2836 15.4014 31.2427C15.9711 31.2018 16.5262 31.0439 17.0322 30.7789C17.5382 30.5139 17.9841 30.1474 18.3421 29.7024C18.7001 29.2574 18.9626 28.7433 19.1131 28.1923C19.2636 27.6413 19.2989 27.0652 19.2168 26.5H10.9907C10.9621 26.6966 10.9477 26.8951 10.9475 27.0938V27.0938ZM27.0632 24.125L24.01 18.4885V11.6562C24.01 9.29417 23.0716 7.02883 21.4014 5.35858C19.7311 3.68833 17.4658 2.75 15.1037 2.75C12.7416 2.75 10.4763 3.68833 8.80605 5.35858C7.1358 7.02883 6.19747 9.29417 6.19747 11.6562V18.4885L3.14441 24.125H27.0632Z" fill="black"/>
                            </svg>
                        </div>
                        <div className="notifications">
                            <div className="notifications_content">
                                <ul>
                                    {notifications.map((val, idx) => (
                                        <li key={idx} className="notification_list" onClick={() => handleNotificationClick(val)}>
                                            <div className="notification_img">{val.img}</div>
                                            <div className="notification_texts">
                                                <span className="med_thick">{val.text}</span>
                                                <span className="light_thin" style={{marginTop: "7px"}}>
                                                    {val.when}</span>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                                {/* <Link to="#" className="notification_base">All Notifications</Link> */}
                            </div>
                        </div>
                        </div>}
                        <div className="profile"> 
                        {/* onClick={() => setShowNotifications(false)}> */}
                            <div className="avatar">
                                <img src={user?.image?user.image:image} />
                            </div>
                            <div className="logout_dropdown">
                                <div className="logout_dropdown_content">
                                    <div style={{border: "none"}}
                                    onClick={() => navigate(userTokenDetails?.accountType==="admin"?"/pc/admin/dashboard/settings":userTokenDetails?.accountType==="client"?"/client/dashboard/settings":userTokenDetails?.accountType==="participant"?"/user-dashboard/settings":"#")}
                                    >
                                        
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" style={{color: "black"}} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-user mb-1 md:my-4 md:mr-2 text-lg w-6 h-6 md:w-6 md:h-6">
                                        <circle cx="12" cy="7" r="4" className="sc-htoDjs dXGcZC mb-1 md:my-4 md:mr-2 text-lg w-6 h-6 md:w-6 md:h-6"></circle>
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" className="sc-gzVnrw iLnVEa mb-1 md:my-4 md:mr-2 text-lg w-6 h-6 md:w-6 md:h-6"></path>
                                    </svg>
                                    <span>Account Settings</span>
                                    </div>
                                <div onClick={handleLogout}>
                                {/* style="enable-background:new 0 0 384.971 384.971;" */}
                                <svg version="1.1" id="Capa_1" fill="black" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
                                viewBox="0 0 384.971 384.971" style={{color: "black"}} xmlSpace="preserve">
                                    <g>
                                        <g id="Sign_Out">
                                            <path d="M180.455,360.91H24.061V24.061h156.394c6.641,0,12.03-5.39,12.03-12.03s-5.39-12.03-12.03-12.03H12.03
                                                C5.39,0.001,0,5.39,0,12.031V372.94c0,6.641,5.39,12.03,12.03,12.03h168.424c6.641,0,12.03-5.39,12.03-12.03
                                                C192.485,366.299,187.095,360.91,180.455,360.91z"/>
                                            <path d="M381.481,184.088l-83.009-84.2c-4.704-4.752-12.319-4.74-17.011,0c-4.704,4.74-4.704,12.439,0,17.179l62.558,63.46H96.279
                                                c-6.641,0-12.03,5.438-12.03,12.151c0,6.713,5.39,12.151,12.03,12.151h247.74l-62.558,63.46c-4.704,4.752-4.704,12.439,0,17.179
                                                c4.704,4.752,12.319,4.752,17.011,0l82.997-84.2C386.113,196.588,386.161,188.756,381.481,184.088z"/>
                                        </g>
                                    </g>
                                </svg>
                                <span>Log out</span>
                                </div>
                                </div>
                            </div>
                        </div>
                    </div>}

                </div>
                {/* {showNotifications && 
                    
                } */}
            </header> 

            <Modal
            isOpen={modalOpen}
            // onAfterOpen={afterOpenModal}
            onRequestClose={closeModal}
            style={customStyles}
            contentLabel="Notification Modal">

                <div className="report_big_txt">Research Invite.</div>

                <br/>

                <div className="main" style={{background:'#fff',borderRadius:"3px",width:"100%", paddingBottom: "40px"}}>
                    <div className="wrapper" style={{boxSizing:"border-box",padding:"20px", lineHeight: "2px",textAlign: "center"}}>
                        <p style={{fontSize:"1.5rem",wordSpacing:".9px",fontWeight: "500"}}>Hi { user ? (user.user ? user.user.name : "there") : "there" },</p>
                        <br/>
                        <p style={{fontWeight: "500"}}>{ modalProject.text }</p>
                    </div>

                    <br/>  

                    <div style={{textAlign: "center",paddingTop: "10px"}}>
                        <button
                        style={{width:"25vw",height:"35px",borderRadius:"5px",backgroundColor:"#0076F7",border:"none",outline:"0"}}><a
                        onClick={() => handleAcceptInvite(modalNotification)}
                        style={{color:"#fff",fontFamily:"inherit",fontSize:"1.2rem",textDecoration: "none"}}>Accept Invite
                        </a></button>
                    </div>  
                </div>

            </Modal>

        </>     
    )
}

export default Header;