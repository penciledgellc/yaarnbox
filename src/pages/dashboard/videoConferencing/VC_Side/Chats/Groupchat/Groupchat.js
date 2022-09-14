import React, { useContext,useState } from "react";
import SVGs from "../../../../../../assets/SVGs";
import "./Groupchat.css";
import "../Chat.css";
import { sendMessageUsingDataChannel } from "../../../../../../utils/webRTCHandler";
import { MeetingContext } from "../../../../../../context/MeetContext";
import { useEffect } from "react";
import { sendGroupMessage } from "../../../../../../utils/wss";
import { UserContext } from "../../../../../../context/UserContext";
import { useSelector } from "react-redux";

const Groupchat = () => {
    const [message,setMessage] = useState('')
     //const [messages,setMessages] = useState([])
const {roomId,messages,participants} = useSelector(state=>state.meet)
const {userTokenDetails} = useContext(UserContext)

// useEffect(()=>{
//     if(stateMessages.length>=0){
//         setMessages(stateMessages)
//     }
// },[stateMessages])


const user = participants.find(p=>p.user._id===userTokenDetails.id);

function handleSendGroupMessage(){
sendGroupMessage({
    content:message,
    room:roomId,
user:user.user
})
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

   
    return (
        <div className="groupchat">
            <div className="GC_messages_wrapper">
                <div className="GC_messages_content">
                    <ul className="GC_messages_lists">
                        {messages.map((val, idx) => (
                            <li className="GC_message_list" key={idx}
                            style={{
                                display: "flex",
                                justifyContent: val?.user===user.user._id?"flex-end":"flex-start"
                            }}>
                                <div className="message_content">
                                    {((idx==0)||(idx>0 && messages[Math.max(0,idx-1)].user!==val.user)) &&
                                        <span className="message_sender"
                                        style={{color: Colors[Math.floor(Math.random()*2)]}}>
                                            {val.name}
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
                        <div className="sendmessage_button" onClick={() => handleSendGroupMessage()}>
                            {SVGs.sendMessage} 
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Groupchat;