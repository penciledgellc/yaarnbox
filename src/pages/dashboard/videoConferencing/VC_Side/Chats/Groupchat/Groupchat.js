import React, { useEffect, useState, useContext } from "react";
import SVGs from "../../../../../../assets/SVGs";
import { sendMessageUsingDataChannel } from "../../../../../../utils/webRTCHandler";
import "./Groupchat.css";
import "../Chat.css";
import { MeetingContext } from "../../../../../../context/MeetContext";
import { sendGroupMessage } from "../../../../../../utils/wss";
import { UserContext } from "../../../../../../context/UserContext";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { saveAs } from "file-saver";
import Modal from 'react-modal';
import { customStyles } from "../Privatechat/Privatechat";
import { getRoomGroupMessages, uploadMessagefile } from "../../../../../../services/userService";
import { setMessages } from "../../../../../../store/meeting";

const Groupchat = () => {
    const [message, setMessage] = useState('')
    const [uploadMessage, setUploadMessage] = useState('');
    const [file, setFile] = useState({})
    const { roomId, messages, participants } = useSelector(state => state.meet)
    const dispatch = useDispatch()
    const { userTokenDetails } = useContext(UserContext)


// useEffect(()=>{
//     console.log("gropu compoennt just mounted!")
//     if(userTokenDetails?.token && messages?.length===0){
//         const accountType = userTokenDetails?.accountType === "client"?"clients":"participants";
//  getRoomGroupMessages(userTokenDetails?.token,accountType,roomId).then(res=>{
//     console.log(res)
//    // dispatch(setMessages())
//  }).catch(err=>console.log(err))
// }
// },[])

  
  
    Modal.setAppElement('#root');

    const [modalOpen, setModalOpen] = React.useState(false);


    function openModal() {
        setModalOpen(true)
    }

    function closeModal() {
        setModalOpen(false);
    }

    const Colors = [
        "#A8A8A8", "#0060FF", "#EB5757"
    ]

    const user = participants.find(p => p.user._id === userTokenDetails.id);

    async function handleSendGroupMessage(msg) {
        if (message.length > 1) {
            sendGroupMessage({
                content: message,
                room: roomId,
                user: user.user
            })
            setMessage('')
        }

        if (msg && userTokenDetails?.token && uploadMessage.length>1) {
            try {
                const formData = new FormData()
                formData.append("file", file)
                const { data } = await uploadMessagefile(userTokenDetails?.token,
                    userTokenDetails?.accountType, formData)
                sendGroupMessage({
                    file: { id: data.id, url: data.url },
                    content: uploadMessage,
                    room: roomId,
                    user: user.user
                })
setUploadMessage('')
closeModal()
            } catch (ex) {
                console.log(ex)
                toast.error("Something went wrong!")
            }
        }
    }

    function handleFileUpload(e) {
        openModal()
        setFile(e.target.files[0])
        console.log(e.target.files[0])
    }

    function handleDownload(data) {
        const fileExtension = data.substring(data.lastIndexOf("."))
        saveAs(data, `shared file${fileExtension}`)
    }
    const handleKeyPressed = (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            handleSendGroupMessage();
        }
    };

    return (
        <div className="groupchat">
            <div className="GC_messages_wrapper">
                <div className="GC_messages_content">
                    <ul className="GC_messages_lists">
                        {messages.map((val, idx) => (
                            <li className="GC_message_list" key={idx}
                                style={{
                                    display: "flex",
                                    justifyContent: val?.user === user?.user?._id ? "flex-end" : "flex-start"
                                }}>
                                <div className="message_content">
                                    {((idx == 0) || (idx > 0 && messages[Math.max(0, idx - 1)].user !== val.user)) &&
                                        <span className="message_sender"
                                            style={{ color: Colors[Math.floor(Math.random() * 2)] }}>
                                            {val.name}
                                        </span>
                                    }
                                    <span className="message_value">{val.content}</span>
                                    {val?.file&&<span style={{color:"#0060FF",cursor:"pointer"}} onClick={()=>handleDownload(val?.file)}>Download File</span>}
                                    <div className="message_time"><span>{val.time}</span></div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                {/* <div className="isTyping">{"Paul is typing..."}</div> */}
            </div>
            <div className="sendmessage">
                <div className="sendmessage_wrapper">
                    <div className="sendmessage_content">
                        {SVGs.paperClip}
                        <input placeholder="Type Something..."
                            onKeyDown={handleKeyPressed}
                            value={message} onChange={(e) => setMessage(e.target.value)}
                        />
                        <div className="sendmessage_button" onClick={() => handleSendGroupMessage(false)}>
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
<button className="upload-message-btn" onClick={() => handleSendGroupMessage(true)}>Send</button>
</div>
      </Modal>
        </div>
    )
}

export default Groupchat;