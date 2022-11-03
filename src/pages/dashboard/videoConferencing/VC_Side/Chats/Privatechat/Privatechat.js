import React, { useState, useEffect,useContext,useRef } from "react";
import "./Privatechat.css";
import "../Chat.css";
import SVGs from "../../../../../../assets/SVGs";
import { MeetingContext } from "../../../../../../context/MeetContext";
import * as wss from "../../../../../../utils/wss";
import { getUsersDirectMessage, uploadMessagefile } from "../../../../../../services/userService";
import { UserContext } from "../../../../../../context/UserContext";
import { useSelector } from "react-redux";
import { useMemo } from "react";
import Modal from 'react-modal';
import { toast } from "react-toastify";
import { saveAs } from "file-saver";

export const customStyles = {
    content: {
      top: '50%',
      left: '50%',
      right: 'auto',
      bottom: 'auto',
      marginRight: '-50%',
      minWidth:"50%",
      height:"70%",
      transform: 'translate(-50%, -50%)',
      borderRadius: "10px",
      padding:"40px"
    },
    
    overlay: {
      background: "rgba(0, 0, 0, 0.4)",
      position: "fixed",
      zIndex: "1000000"
  },
  };

const getDirectChatHistory = (directChatHistory, userSocketId = null) => {
    console.log(directChatHistory);
    if (!userSocketId || !directChatHistory) {
      return [];
    }
    const chatHistory = directChatHistory?.filter((h) => h.userSocketId === userSocketId);

    return chatHistory ? chatHistory : [];
}

const Privatechat = ({ handleHide, hide }) => {

    const {activeConversation, directChatHistory, participants,roomId} = useSelector(state=>state.meet)
    const {userTokenDetails,user:userInfo}= useContext(UserContext);

const [messages,setMessages] = useState([])
const [newMessage,setNewMessage] =useState('')
const [uploadMessage,setUploadMessage] =useState('');
const [fileUploaded,setFileUploaded]=useState(false)

// const participants =[{
//     _id:"dlkddldld",
//     room:"lddodododdd",
//     user:{name:"Felix"},
//     socketId:"00ejeke0ee",
//     image:"https://res.cloudinary.com/netgro/image/upload/v1664027459/yaarnboxmax/qbm0shlwdngent6gtccm.png",

// }]



// const ParticipantsPics = [Lady,MrUyi,Paul,Ibukun,Oluseyi]
Modal.setAppElement('#root');

const [modalOpen, setModalOpen] = React.useState(false);


function openModal() {
    setModalOpen(true)
    }
    
    function closeModal() {
        setModalOpen(false);
      }

      const messageContainerRef = useRef()

      useEffect(()=>{
messageContainerRef.current?.scrollIntoView({ behavior: "smooth" });
},[messages.length])

      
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


async function sendMessage(msg){
    if(activeConversation?._id?.length>1&&newMessage.length>=1){
    wss.sendDirectMessage({
        senderId: user._id,
        receiverId:activeConversation?._id,
        content:newMessage,
        room:roomId,
        senderSocketId:user.socketId,
        receiverSocketId:activeConversation.socketId,
        senderName:user.user.name
    })
    setNewMessage("");
}

    if(msg&&uploadMessage.length>=1&&userTokenDetails?.token){
        try{
            const formData = new FormData()
            formData.append("file",file)
            const {data} = await uploadMessagefile(userTokenDetails?.token,userTokenDetails?.accountType,formData)
            wss.sendDirectMessage({
                senderId: user._id,
                receiverId:activeConversation?._id,
                content:uploadMessage,
                file:{id:data.id,url:data.url},
                room:roomId,
                senderSocketId:user.socketId,
                receiverSocketId:activeConversation.socketId,
                senderName:user.user.name
            })
            setUploadMessage("")
            closeModal()
        }catch(ex){
console.log(ex)
toast.error("Something went wrong!")
        }
      ;
    }

   
}

const handleKeyPressed = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      sendMessage();
    }
  };

  const [file,setFile] = useState({})

   function handleFileUpload(e){
    openModal()
     setFile(e.target.files[0])
     console.log(e.target.files[0])
  }

  function handleDownload(data){
const fileExtension = data.substring(data.lastIndexOf("."))
saveAs(data,`shared file${fileExtension}`)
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
            <div className="PC_message_lists" >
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
                                {message?.file&&<span style={{color:"#0060FF",cursor:"pointer"}} onClick={()=>handleDownload(message?.file)}>Download File</span>}
                                <div className="message_time"><span>{message.time}</span></div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="sendmessage" >
                <div className="sendmessage_wrapper">
                    
                    <div className="sendmessage_content">
                       <div> 
                       {SVGs.paperClip}
                       </div>
                        <input placeholder="Type Something..." 
                        id="message-input"
                        value={newMessage}  onKeyDown={handleKeyPressed}
                         onChange={(e)=>setNewMessage(e.target.value)} />
                        <div className="sendmessage_button" onClick={() => sendMessage(false)}>
                            {SVGs.sendMessage} 
                        </div>
                    </div>
                    <input type="file"
                    className="upload-file-msg"
                    onChange={handleFileUpload}
                       />
                </div>
            </div>

            <Modal
        isOpen={modalOpen}
        // onAfterOpen={afterOpenModal}
        onRequestClose={closeModal}
        style={customStyles}
        contentLabel="Example Modal"    
      >
      <div style={{padding:"30px"}}>
      <h1 className="upload-modal-title">Uploaded file</h1>
      <div className="upload-file-name">
<p >
{file.name}
</p>
      </div>

<input type="text" placeholder="Enter message"
value={uploadMessage}
 className="upload-message-input" 
onChange={e=>setUploadMessage(e.target.value)}/>
<br/>
<button className="upload-message-btn" onClick={() => sendMessage(true)}>Send</button>
</div>
      </Modal>

        </div>
    )
}

export default Privatechat;