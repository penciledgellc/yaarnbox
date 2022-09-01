import React, { useContext,useState } from "react";
import SVGs from "../../../../../../assets/SVGs";
import "./Groupchat.css";
import "../Chat.css";
import { sendMessageUsingDataChannel } from "../../../../../../utils/webRTCHandler";
import { MeetingContext } from "../../../../../../context/MeetContext";

const Groupchat = ({ Groupmessages }) => {
    const [message,setMessage] = useState('')
const {meet,meetDispatch} = useContext(MeetingContext)

function handleSendGroupMessage(){
sendMessageUsingDataChannel(message,meet,meetDispatch)
setMessage('')
}

const handleKeyPressed = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSendGroupMessage();
    }
  };
    const Colors = [
        "#A8A8A8", "#0060FF","#EB5757"
    ]

    var today =  Date.now();
    console.log(today);
var time = today.getHours() + ":" + today.getMinutes();
    return (
        <div className="groupchat">
            <div className="GC_messages_wrapper">
                <div className="GC_messages_content">
                    <ul className="GC_messages_lists">
                        {Groupmessages.map((val, idx) => (
                            <li className="GC_message_list" key={idx}
                            style={{
                                display: "flex",
                                justifyContent: val?.messageCreatedByMe?"flex-end":"flex-start"
                            }}>
                                <div className="message_content">
                                    {((idx==0)||(idx>0 && Groupmessages[Math.max(0,idx-1)].sender!==val.sender)) &&
                                        <span className="message_sender"
                                        style={{color: Colors[Math.floor(Math.random()*2)]}}>
                                            {val.sender}
                                        </span>
                                    }
                                    <span className="message_value">{val.content}</span>
                                    <div className="message_time"><span></span></div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="sendmessage">
                <div className="sendmessage_wrapper">
                    <div className="sendmessage_content">
                        {SVGs.paperClip}
                        <input placeholder="Type Something..."
                         onKeyDown={handleKeyPressed}
                         value={message} onChange={(e)=>setMessage(e.target.value)}/>
                        <div className="sendmessage_button" onClick={handleSendGroupMessage}>
                            {SVGs.sendMessage} 
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Groupchat;