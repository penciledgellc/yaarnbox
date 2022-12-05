import React, { useContext, useState } from "react";
import { useSelector } from "react-redux";
import SVGs from "../../../../../assets/SVGs";
import "./Participants.css";


const Participants = ({ changeToggled, toggleContent }) => {

    const [showParticipants, setShowParticipants] = useState(true);
    const {participants} = useSelector(state=>state.meet);

    console.log('participants-->', participants);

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
                    {/* {isRoomHost&& <div className="add_participants" onClick={openModal}>
                        <span>Mute All</span>
                        {isMicMuted?SVGs.microphoneWhiteSlash:SVGs.microphoneWhite}
                    </div>} */}
                    <div className="participants_dropdown_toggler"
                    onClick={() => handleToggler()}
                    style={{transform: `rotate(${showParticipants?"0deg":"180deg"})`}}>
                        {SVGs.arrowDownBlue}
                    </div>
                </div>
            </div>
            <div
            className={`participants_dropdown_content`}>
                <div className="participants_dropdown">
                    <ul className="participants_dropdown_lists">
                        {participants.map((val, idx) => (
                            <li className="a_participant" key={idx}>
                                <div className="participant_div">
                                    <div className="participant_dets">
                                    {val.image?<img src={val.image} />:<i class="fa fa-user" aria-hidden="true"></i>}
                                        <span>{val?.user?.name}</span>
                                    </div>
                                    <div className="participant_mode">
                                        {/* <div className="participant_microphone">
                                            {false ? 
                                                SVGs.microphoneRedSlash :
                                                SVGs.microphoneBlue
                                            }
                                        </div>
                                        <div className="participant_video">
                                            {true ?
                                                SVGs.videoBlue :
                                                SVGs.videoRedSlash
                                            }
                                        </div> */}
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