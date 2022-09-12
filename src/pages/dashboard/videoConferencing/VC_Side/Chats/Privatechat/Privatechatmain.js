import React, { useState,useContext } from "react";
import "./Privatechartmain.css";
import Privatechat from "./Privatechat";
import { meetActions, MeetingContext } from "../../../../../../context/MeetContext";
import { useDispatch, useSelector } from "react-redux";
import { setActiveConversation } from "../../../../../../store/meeting";

const PrivateChartMain = () => {
    const {activeConversation,participants,socketId} = useSelector(state=>state.meet);
    const [personalChat, setPersonalChat] = useState({});
    const [hide, setHide] = useState(true);
const dispatch = useDispatch()

    const changeState = (val) => {
        console.log(val)
        // meetDispatch({
        //     type:meetActions.SET_ACTIVE_CONVERSATION,
        //     payload:val
        // })
dispatch(setActiveConversation(val))
        setHide(false);
    }

    const handleHide = () => {
        setHide(true);
    }

    const newPariticipants = participants?.filter(p=>p.socketId!==socketId)

    return (
        <div className="PC_container">
            <div className="PC_wrapper">
            <div className="PC_list_container">
                <ul className="PC_lists">
                {newPariticipants?.length===0&&<p style={{textAlign:"center"}}>No Participants</p>}
                    {newPariticipants.map((val, idx) => (
                        <li className="PC_list" key={idx}
                        onClick={() => changeState(val)}>
                            <img src={val.img} />
                            <div className="PC_list_txt">
                                <span className="PC_list_name">{val?.identity?val?.identity:""}</span>
                                <span className="PC_list_label">Start Messaging</span>
                                
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
            <Privatechat handleHide={handleHide} hide={hide} />
            </div>
        </div>
    )
}

export default PrivateChartMain;