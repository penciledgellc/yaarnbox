import React, { useState } from "react";
import SVGs from "../../../../../../assets/SVGs";
import "./Participants.css";


const Participants = ({ participants, changeToggled, toggleContent }) => {

    const [showParticipants, setShowParticipants] = useState(true);
    const bothToggled = () => {
        return toggleContent["participants"] && toggleContent["chats"];
    }
    const isParticipant = () => {
        return toggleContent["participants"]
    }
    const handleToggler = () => {
        setShowParticipants(!showParticipants);
        changeToggled("participants");
    }

    return (
        //  ${showParticipants?"grow":"hide"}
        // style={{height: showParticipants?"31%":"56px"}}>
        <div 
        className={`Participants ${bothToggled()?"mid":isParticipant()?"max":"min"}`}>
            <div className="participants">
                <div className="participants_content">
                    <span>Participants</span>
                    <div className="participants_dropdown_toggler"
                    onClick={() => handleToggler()}
                    style={{transform: `rotate(${showParticipants?"0deg":"180deg"})`}}>
                        {SVGs.arrowDownBlue}
                    </div>
                </div>
            </div>
            {/* // style={{height: showParticipants?"calc(100% - 55px)":"0px"}}> */}
            <div
            className={`participants_dropdown_content`}>
            {/* style={{
                height: bothToggled()?"calc(41% - 54px)":isParticipant()?"calc(100% - 55px)":"0px"
            }}> */}
                <div className="participants_dropdown">
                    <ul className="participants_dropdown_lists">
                        {participants.map((val, idx) => (
                            <li className="a_participant" key={idx}>
                                <div className="participant_div">
                                    <div className="participant_dets">
                                        <img src={val.img} />
                                        <span>{val.Name}</span>
                                    </div>
                                    <div className="participant_mode">
                                        <div className="participant_microphone">
                                            {val.isMute ? 
                                                SVGs.microphoneRedSlash :
                                                SVGs.microphoneBlue
                                            }
                                        </div>
                                        <div className="participant_video">
                                            {val.videoOn ?
                                                SVGs.videoBlue :
                                                SVGs.videoRedSlash
                                            }
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Participants;