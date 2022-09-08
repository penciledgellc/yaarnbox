import React, { useState, useEffect } from "react";
import "./sidebar.css";
import { Link } from "react-router-dom";
import Data from "./usersidebarData";

const UserSidebar = ({ full }) => {

    const [id, setId] = useState(0);
    const [dropdown, setDropdown] = useState(false);
    // const [isMobile, setIsMobile] = useState(false);
    const workspace = ["My Researches", "My Projects", "My Progress"];
    const handleRoute = (val) => {
        return;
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
                                <img src={val.img} 
                                style={{filter: idx===id&&"brightness(0) invert(1)"}} />
                                <span className="route_txt">{val.text}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
                
            </div>
        </div>
    )
}

export default UserSidebar;