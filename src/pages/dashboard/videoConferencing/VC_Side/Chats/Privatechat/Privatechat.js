import React, { useState, useEffect,useContext } from "react";
import "./Privatechat.css";
import "../Chat.css";
import SVGs from "../../../../../../assets/SVGs";
import { MeetingContext } from "../../../../../../context/MeetContext";
import * as wss from "../../../../../../utils/wss";
import { getUsersDirectMessage } from "../../../../../../services/userService";
import { UserContext } from "../../../../../../context/UserContext";
import { useSelector } from "react-redux";
import { useMemo } from "react";

const getDirectChatHistory = (directChatHistory, userSocketId = null) => {
    console.log(directChatHistory);
    if (!userSocketId || !directChatHistory) {
      return [];
    }
    const chatHistory = directChatHistory?.filter((h) => h.userSocketId === userSocketId);

    return chatHistory ? chatHistory : [];
}

const Privatechat = ({ handleHide, hide }) => {

    const {activeConversation, directChatHistory,participants,roomId} = useSelector(state=>state.meet)
    const {userTokenDetails,user:userInfo}= useContext(UserContext);

const [messages,setMessages] = useState([])
const [newMessage,setNewMessage] =useState('')


useEffect(()=>{
    setMessages(getDirectChatHistory(
    directChatHistory,
    activeConversation?activeConversation.socketId:null
    ))
    console.log("messages-->",messages)
    },[activeConversation?.socketId,directChatHistory?.length])

// useEffect(()=>{
// setMessages(getDirectChatHistory(
// directChatHistory,
// activeConversation?activeConversation.socketId:null
// ))
// console.log("messages-->",messages)
// },[activeConversation, directChatHistory])

const user = participants.find(p=>p.user._id===userTokenDetails.id);


function sendMessage(){
    if(activeConversation._id.length>1&&newMessage.length>=1){
    wss.sendDirectMessage({
        senderId: user._id,
        receiverId:activeConversation?._id,
        content:newMessage,
        room:roomId,
        senderSocketId:user.socketId,
        receiverSocketId:activeConversation.socketId,
        senderName:user.user.name

    })}
    setNewMessage("");
}

const handleKeyPressed = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      sendMessage();
    }
  };

  async function handleFileUpload(){
    console.log("clicked")
  }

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
                <span>{activeConversation?.user?.name}</span>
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
                                <span className="message_value">{message.content}</span>
                                <div className="message_time"><span>{message.time}</span></div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="sendmessage">
                <div className="sendmessage_wrapper">
                    <div className="sendmessage_content">
                       <div onClick={()=>handleFileUpload()}> {SVGs.paperClip}</div>
                        <input placeholder="Type Something..." 
                        id="message-input"
                        value={newMessage}  onKeyDown={handleKeyPressed}
                         onChange={(e)=>setNewMessage(e.target.value)} />
                        <div className="sendmessage_button" onClick={() => sendMessage()}>
                            {SVGs.sendMessage} 
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Privatechat;