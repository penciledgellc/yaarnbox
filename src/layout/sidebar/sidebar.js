import React, { useState, useEffect, useContext } from "react";
import "./sidebar.css";
import { Link, useNavigate } from "react-router-dom";
import clientData from "./sidebarClientData";
import participantData from "./sidebarParticipantData";
import adminData from "./sideBarAdminData";
import { LOGOUT_USER, UserContext, USER_PROFILE } from "../../context/UserContext";
import { toast } from "react-toastify";

const Sidebar = ({ full }) => {

    const [id, setId] = useState(0);
    const [dropdown, setDropdown] = useState(false);
    const path = window.location.pathname;
    const navigate = useNavigate();
    const { userTokenDetails, userTokenDetailsDispatch, userDispatch } = useContext(UserContext);
    // const [isMobile, setIsMobile] = useState(false);
    const clientWorkspace = [
        {
            text: "Create Project",
            link: "/client/dashboard/projects/create"
        },
        {
            text: "Create Report",
            link: "/client/dashboard/reports/create"
        }
    ];
    // const participantWorkspace = [
    //     {
    //         text: "Create Project",
    //         link: "/participant/dashboard/projects"
    //     }
    // ];
    const handleRoute = (val) => {
        navigate(val)
        return;
    }

    const checkRoute = (index, val) => {
        if (index === 0) return path === val;
        else return path.includes(val);
    }


    const data = userTokenDetails?.accountType === "client" ? clientData : userTokenDetails?.accountType === "participant" ? participantData : adminData;
    const handleLogout = (e) => {
        e.preventDefault();
        localStorage.clear();
        let details = { ...userTokenDetails }
        userTokenDetailsDispatch({
            type: LOGOUT_USER,
        })
        userDispatch({
            type: USER_PROFILE,
            payload: {}
        })
        navigate(details?.accountType === "admin" ?
            "/pc/admin/login" :
            "/login");
        details = {};
        toast.success("Successfully logged out!")
    }

    return (
        <div className={full ? "sidebar_full" : "sidebar"}>
            <div className="sidebar_contents">
                <div className="sidebar_workspace">

                    {userTokenDetails?.accountType !== "admin" && <span
                        onClick={() => setDropdown(!dropdown)}>
                        {full ? "Create" : ""}
                        {full &&
                            <svg width="20px" height="20px" viewBox="0 0 24 24"
                                style={{ transform: !dropdown ? "rotate(0deg)" : "rotate(180deg)" }}
                                xmlns="http://www.w3.org/2000/svg">
                                <rect x="0" fill="none" width="24" height="24" />
                                <g><path d="M7 10l5 5 5-5" /></g>
                            </svg>
                        }
                    </span>}

                    {dropdown &&
                        <div className="workspace_dropdown">
                            <div className="workspace_dropdown_content">
                                {clientWorkspace.map((val, idx) => (
                                    <div className="workspace_dropdown_span"
                                        key={`workspace-${idx}`} onClick={() => navigate(val.link)}>
                                        {val.text}
                                    </div>
                                ))}
                            </div>
                        </div>
                    }
                </div>

                <ul className="sidebar_routes">
                    {data.map((val, idx) => (
                        <li key={idx}>
                            <Link to={val.link}
                                className={full ? "sidebar_route_full" : "sidebar_route"}
                                style={{ textDecoration: "none" }}
                                onClick={() => handleRoute(val.link)}>
                                <img src={val.img} style={{ opacity: checkRoute(idx, val.link) ? "1" : "0.6" }} />
                                <span className="route_txt"
                                    style={{ color: (checkRoute(idx, val.link)) ? "white" : "rgba(255, 255, 255, 0.6)" }}>
                                    {val.text}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="invite">
                    <Link to="/logout" className={full ? "invite_link_full" : "invite_link"}
                        style={{ textDecoration: "none" }} onClick={(e) => handleLogout(e)}>
                        <svg version="1.1" id="Capa_1" fill="rgba(255, 255, 255, 0.7)" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
                            viewBox="0 0 384.971 384.971" style={{ maxWidth: "30px" }} xmlSpace="preserve">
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
                        <span className="invite_txt">Logout</span>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Sidebar;