import React, { useState, useEffect } from "react";
import "./sidebar.css";
import { Link } from "react-router-dom";
import Data from "./usersidebarData";

const UserSidebar = ({ full }) => {

    const [id, setId] = useState(0);
    const [dropdown, setDropdown] = useState(false);
    const path = window.location.pathname;
    // const [isMobile, setIsMobile] = useState(false);
    const workspace = ["My Researches", "My Projects", "My Progress"];
    const handleRoute = (val) => {
        return;
    }

    const checkRoute = (index, val) => {
        if(index===0) return path === val;
        else return path.includes(val);
    }

    return (
        <div className={full ? "sidebar_full" : "sidebar"}>
            <div className="sidebar_contents">
                
                
                <ul className="sidebar_routes">
                    {Data.map((val, idx) => (
                        <li key={idx}
                        style={{marginTop: idx==0?"10px":"30px"}}>
                            <Link to={val.link} 
                            className={full ? "sidebar_route_full" : "sidebar_route"}
                            style={{textDecoration: "none"}}
                            onClick={() => setId(idx)}>
                                <img src={val.img} style={{opacity: checkRoute(idx,val.link)?"1":"0.7"}}/>
                                <span className="route_txt"
                                style={{color: (checkRoute(idx,val.link))?"white":"rgba(255, 255, 255, 0.7)"}}>
                                    {val.text}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
                
            </div>
        </div>
    )
}

export default UserSidebar;