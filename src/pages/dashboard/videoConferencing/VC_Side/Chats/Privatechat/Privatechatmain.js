import React, { useState } from "react";
import "./Privatechartmain.css";
import Privatechat from "./Privatechat";
import { meetActions, MeetingContext } from "../../../../../../context/MeetContext";
import { useDispatch, useSelector } from "react-redux";
import { setActiveConversation } from "../../../../../../store/meeting";
import { useContext } from "react";
import { UserContext } from "../../../../../../context/UserContext";

const PrivateChartMain = () => {
    const {activeConversation,participants,socketId} = useSelector(state=>state.meet);
    const {userTokenDetails} = useContext(UserContext)
    const [personalChat, setPersonalChat] = useState({});
    const [hide, setHide] = useState(true);
    const dispatch = useDispatch()

    const changeState = (val) => {
        dispatch(setActiveConversation(val))
        setHide(false);
    }

    const handleHide = () => {
        setHide(true);
    }


    const newPariticipants = participants?.filter(p=>p?.user?._id!==userTokenDetails?.id)
    return (
        <div className="PC_container">
            <div className="PC_wrapper">
            <div className="PC_list_container">
                <ul className="PC_lists">
                    {newPariticipants.map((val, idx) => (
                        <li className="PC_list" key={idx}
                        onClick={() => changeState(val)}>
                            {val.image?<img src={val.image} />:<i class="fa fa-user" aria-hidden="true"></i>}
                            <div className="PC_list_txt">
                                <span className="PC_list_name">{val?.user?.name}</span>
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