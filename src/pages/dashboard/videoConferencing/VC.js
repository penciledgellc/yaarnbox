import React, { useContext, useEffect, useState } from "react";
import VCTop from "./VC_Top/VC_Top";
import "./VC.css";
import Data from "./VC_data";
import VCSide from "./VC_Side/VC_Side";
import VCLive from "./VC_Main/VCLive";
import {Navigate, useLocation,useNavigate,useParams} from "react-router-dom";
import { joinRoomMeeting } from "../../../services/userService";
import { meetActions, MeetingContext } from "../../../context/MeetContext";
import * as webRTCHandler from "../../../utils/webRTCHandler";
import { UserContext } from "../../../context/UserContext";
import { useSelector } from "react-redux";

const VideoConferencing = () => {
const {search,pathname} = useLocation()
    const [participants, setParticipants] = useState(Data.participants);
    const [gcMessages, setGcMessages] = useState(Data.GC);
    const [showSide, setShowSide] = useState(false);
  //  const {meet,meetDispatch} = useContext(MeetingContext)
    const {userTokenDetails} = useContext(UserContext)
const {state} = useLocation()
const navigate = useNavigate()

const {isRoomHost,roomId,participants:meetParticipants} = useSelector(state=>state.meet)

    const updateParticipants = () => {
        // const updatedArray = 
    }
    const showSideView = () => {
        setShowSide(true);
    }
    const hideSideView = () => {
        setShowSide(false);
    }

    const getLocalInitConn = async () => { 
        // if(userTokenDetails?.accountType==="participant"){
        //     await webRTCHandler.getLocalPreviewAndInitRoomConnection(meet?.isRoomHost,meet?.indentity,meet?.roomId,false,meet,userTokenDetails.id) 
        // }else if(userTokenDetails?.accountType==="client"){
        //     if(!state.projectId || !state.title) return navigate("/dashboard/projects") 
        //    else{
        //    await webRTCHandler.getLocalPreviewAndInitRoomConnection(meet?.isRoomHost,meet?.indentity,meet?.roomId,false,meet,userTokenDetails.id,state.projectId,state.title) 
        //    }
        // }
        await webRTCHandler.getLocalPreviewAndInitRoomConnection(isRoomHost,roomId,userTokenDetails.id,
            "63033f995587ad4638acb223",
            "jjjjjj"
            )
   
    }

    useEffect(()=>{
      getLocalInitConn()
    },[])
    

//     useEffect(()=>{
// if(!meet?.isRoomHost && userTokenDetails?.accountType==="client") return navigate("/dashboard/projects")
// if(!meet?.isRoomHost && userTokenDetails?.accountType==="participant") return navigate("/login")
//     },[])
    return (
        <div className="VC">
            <VCTop participants={participants} />
            <div className="VC_mid">
                <VCLive 
                showSide={showSide}
                participants={participants} 
                showSideView={showSideView} 
                />
                <VCSide 
                hideSideView={hideSideView}
                showSide={showSide}
                // participants={meetParticipants} 
                // participantsMessages={meet.messages} 
                />
            </div>
        </div>
    )
}

export default VideoConferencing;