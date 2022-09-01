import React, { useState, useEffect, useContext } from "react";
import "./Privatechat.css";
import "../Chat.css";
import SVGs from "../../../../../../assets/SVGs";
import { MeetingContext } from "../../../../../../context/MeetContext";
import * as wss from "../../../../../../utils/wss";

const getDirectChatHistory = (directChatHistory, socketId = null) => {
    console.log(directChatHistory);
    console.log(socketId);
    if (!socketId || !directChatHistory) {
      return [];
    }
    const history = directChatHistory.find((h) => h.socketId === socketId);

    return history ? history.chatHistory : [];
}

const Privatechat = ({personalMessage,handleHide, hide }) => {
    const {meet:{identity,activeConversation, directChatHistory,socketId}} = useContext(MeetingContext)
    console.log(personalMessage)
const [messages,setMessages] = useState([])
const [newMessage,setNewMessage] =useState('')

useEffect(()=>{
setMessages(getDirectChatHistory(
directChatHistory,
activeConversation?activeConversation.socketId:null
))
},[activeConversation, directChatHistory])

    function sendMessage(){
        if(activeConversation.socketId.length>1&&newMessage.length>=1){
        wss.sendDirectMessage({
            receiverSocketId:activeConversation.socketId,
            identity,
            messageContent:newMessage,
        })}
        setNewMessage("");
    }

    const handleKeyPressed = (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          sendMessage();
        }
      };

var today = new Date();
var time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
    return (
        //!hide ? "PC_div_in":"PC_div_out"}>
        <div className={"PC_div"}
        style={{left: !hide?"0%":"100%"}}>
        {/* style={{transform: `translateX(${!hide?"-400px":"0px"})`}}> */}
            <div className="PC_top_div">
                <div className="arrow_back"
                onClick={() => handleHide()}>
                    {SVGs.arrowDownBlue}
                </div>
                <span>{activeConversation?.identity}</span>
            </div>
            <div className="PC_message_lists">
                <ul>
                    {messages.map((message, idx) => (
                        <li className="PC_message_list" key={idx}
                        style={{
                            display: "flex",
                            justifyContent: message.isAuthor?"flex-end":"flex-start"
                        }}>
                            <div className="message_content">
                                {/* {((idx==0)||(idx>0 && personalMessages[Math.max(0,idx-1)].sender!==val.sender)) &&
                                    <span className="message_sender"
                                    style={{color: Colors[Math.floor(Math.random()*2)]}}>
                                        {val.sender}
                                    </span>
                                } */}
                                <span className="message_value">{message.messageContent}</span>
                                <div className="message_time"><span></span></div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="sendmessage">
                <div className="sendmessage_wrapper">
                    <div className="sendmessage_content">
                        {SVGs.paperClip}
                        <input placeholder="Type Something..." value={newMessage}
                        onKeyDown={handleKeyPressed}
                         onChange={(e)=>setNewMessage(e.target.value)}/>
                        <div className="sendmessage_button" onClick={sendMessage}>
                            {SVGs.sendMessage} 
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Privatechat;