import React, { useState } from "react";
import { useRef } from "react";
import threeDotsIcon from "../../assets/three_dots_vertical.svg";
import useClickOutside from "../../hooks/useClickOutside";
import "./style.css";

const ThreeDotsIcon = ({ actions, handleActions }) => {
    const [ showActions, setShowActions ] = useState(false);
    const actionsRef = useRef(null);
    
    useClickOutside(actionsRef, () => setShowActions(false));

    return <>
        <div className="menu__Actions__Container">
            { showActions && <ul className="menu__Actions" ref={actionsRef}>
                {
                    !actions ? <></> :
                    !Array.isArray(actions) ? <></> :
                    React.Children.toArray(actions.map((action, index) => {
                        return <li onClick={(e) => handleActions[index](e)}>{action}</li>
                    }))
                }
            </ul> }
            <img src={threeDotsIcon} alt="vertical menu icon" onClick={() => setShowActions(!showActions)} />
        </div>
    </>
}

export default ThreeDotsIcon;