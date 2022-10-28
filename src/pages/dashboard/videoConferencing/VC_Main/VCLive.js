import React, { useState } from "react";
import SVGs from "../../../../assets/SVGs";
import { useLocation, useNavigate } from "react-router-dom";
import "./VCLive.css";
import * as webRTCHandler from "../../../../utils/webRTCHandler";
import { useSelector } from "react-redux";
//import { disconnectUser } from "../../../../utils/wss";
import Video from "./Video";
import { toast } from "react-toastify";
import { startRecord, stopRecord } from "../../../../utils/wss";
// import { disconnectUser } from "../../../../utils/wss";

const VCLive = ({ showSide, showSideView }) => {
    const constraints = {
        audio: false,
        video: true,
      };
    const navigate = useNavigate();
    const [showGallery, setShowGallery] = useState(true);
    const [screenSharingStream, setScreenSharingStream] = useState(null);
    const [isScreenSharingActive, setIsScreenSharingActive] = useState(false);
    const [isMicMuted,setIsMicMuted] = useState(false);
    const [isCameraMuted,setIsCameraMuted] = useState(false);
    const [hostLeaving, setHostLeaving] = useState(false)
    const {socketId,participants,isRecording,isRoomHost,roomId} = useSelector(state=>state.meet)

    const hostParticipant = participants.filter(participant => participant.isRoomHost)[0]
    const localParticipant = participants.filter(participant => participant.socketId === socketId)[0]

    const {state} = useLocation()

    const handleScreenShareToggle = async () => {
        // setIsScreenSharingActive(!isScreenSharingActive)
        const video = document.getElementById(`${socketId}-video`)
          if (!isScreenSharingActive) {
            let stream = null;
            try {
              stream = await navigator.mediaDevices.getDisplayMedia(constraints);
            } catch (err) {
              console.log(
                "error occurred when trying to get an access to screen share stream"
              );
            }
            if (stream) {
              setScreenSharingStream(stream);
      
              webRTCHandler.toggleScreenShare(isScreenSharingActive, stream);
              setIsScreenSharingActive(true);
              console.log(stream)
            
              if(!isRoomHost){
                  video.srcObject=stream;
                }else{
                  video.style.display = 'none'

              }
              // execute here function to switch the video track which we are sending to other users
            }
          } else {
            if(isRoomHost){
              video.style.display = 'block'
            }else{
                video.srcObject=webRTCHandler.localStream
            }
           // setIsScreenSharingActive(!isScreenSharingActive)
            webRTCHandler.toggleScreenShare(isScreenSharingActive);
            setIsScreenSharingActive(false);
      
            // stop screen share stream
            screenSharingStream.getTracks().forEach((t) => t.stop());
            setScreenSharingStream(null);
          }
        };
        const notHostParticipants = participants.filter(user=>!user.isRoomHost)
        const handleMicToggle = () => {
            setIsMicMuted(!isMicMuted)
            webRTCHandler.toggleMic(socketId, isMicMuted, roomId)
            }
            
            const handleCameraToggle = () => {
              setIsCameraMuted(!isCameraMuted)
              webRTCHandler.toggleCamera(socketId, isCameraMuted, roomId)
            }

            const handleHostEnd = () => {
              handleRoomDisconnection(true)
            }

            const handleRoomDisconnection = (hostEnd=false) => {
                if(state.redirectUrl){
                  console.log("hostEnd-->", hostEnd);
                  webRTCHandler.disconnectUser(hostEnd)
                  window.location.href = state.redirectUrl;
              }else{
                if(isRoomHost){
                  webRTCHandler.disconnectUser(hostEnd)
                    window.location.href="/client/dashboard/projects"
                }else{
                  webRTCHandler.disconnectUser(hostEnd)
                    window.location.href="/user-dashboard/research"
                }
              }
            }
            console.log("isRecording-->", isRecording);
            const [recordSession,setRecordSession] =useState(isRecording)

            // function handleRecording(){
            //   if(!recordSession){
            //     setRecordSession(true)
            //     webRTCHandler.recordVideo()
            //   }else{
            //     webRTCHandler.stopRecording()
            //   }
            // }

            //  new implementaiton for recording
let mediaRecorder = null;

//  async function recordScreen() {
//    return await navigator.mediaDevices.getDisplayMedia({
//        audio: true, 
//        video: { mediaSource: "screen"}
//    });
//  }
 
//  function createRecorder (stream, mimeType) {  
//    // the stream data is stored in this array
//    let recordedChunks = []; 
 
//    const mediaRecorder = new MediaRecorder(stream);
 
//    mediaRecorder.ondataavailable = function (e) {
//      if (e.data.size > 0) {
//        recordedChunks.push(e.data);
//      }  
//    };
//    mediaRecorder.onstop = function () {
//       saveFile(recordedChunks);
//       recordedChunks = [];
//    };
//    mediaRecorder.start(200); // For every 200ms the stream data will be stored in a separate chunk.
//    return mediaRecorder;
//  }
 
//  function saveFile(recordedChunks){
 
//    const blob = new Blob(recordedChunks, {
//       type: 'video/webm'
//     });
//    // let filename = window.prompt('Enter file name'),
//      let downloadLink = document.createElement('a');
//     downloadLink.href = URL.createObjectURL(blob);
//     downloadLink.download = `video.webm`;
 
//     document.body.appendChild(downloadLink);
//     downloadLink.click();
//     URL.revokeObjectURL(blob); // clear from memory
//     document.body.removeChild(downloadLink);
//  }

            // async function handleRecording(){
            //   if(!recordSession){
            //     setRecordSession(true)
            //     let stream = await recordScreen()
            //     let mimeType = 'video/webm';
            //     mediaRecorder=createRecorder(stream,mimeType)
            //     console.log("mediaRecorder",mediaRecorder)
            //     toast.info("Started Recording!")
            //   }else{
            //     mediaRecorder?.stop()
            //     toast.info("Stopped Recording!")
            //   }
            //             }

            async function handleRecording(){
                  if(!recordSession){
                    setRecordSession(true)
                    webRTCHandler.recordVideo()
                    startRecord(roomId)
                    toast.info("Started Recording!")
                  }else{
                    setRecordSession(false)
                    stopRecord(roomId)
                    toast.info("Stopped Recording!")
                  }
                  console.log(isRecording);
            }
            
    return (
        <div 
        className={`VC_live_container${showSide?"_hide":""}`}>
            <div className="VC_live_wrapper">
                <div className="VC_live_content">
                    <div className={`VC_Live_video${showGallery?"":"_full"}`} id={!isScreenSharingActive&&"VC_Live_video"}>
                        <div className="full_video_toggler"
                        id="full_video_toggler"
                        onClick={() => setShowGallery(!showGallery)}
                        >
                            {SVGs.maximizer}
                        </div>
                        {isScreenSharingActive&&isRoomHost? <Video socketId={socketId} stream={screenSharingStream}/>:null}
                        {/* <video muted autoPlay controls>
                            <source src={video} type="video/mp4"></source>
                        </video> */}
                        {/* <div className="VC_LCB_video_base">
                          <div className="VC_LCB_video_base_name">
                              {val.user.name}
                          </div>
                          <div className="VC_LCB_video_base_icon"
                          style={{backgroundColor: isMicMuted?"red":"blue"}}>
                              {isMicMuted ?
                                  SVGs.microphoneBlue : SVGs.microphoneWhiteSlash
                              }
                          </div>
                        </div> */}
                        { isRecording ?
                          <div className="full_video_absolute_base">
                            <div className="full_video_bearer_name">{SVGs.meetingRecordCircle} Recording</div>
                        </div> : null}
                        {/* <div className="full_video_absolute_base">
                          <div className="full_video_bearer_name">{localParticipant.user.name}</div>
                        </div> */}
                  </div>
                   <div className="VC_live_content_base" style={{height:!showGallery?"0px":"150px"}}>
                        <div className="VC_LCB_overflow"
                        id="VC_LCB_overflow"
                        style={{width: `calc(${notHostParticipants.length} * 300px)`}} >
                          {/* {notHostParticipants.map((val, idx) => ( */}
                                 {/* <div className="VC_LCB_video" id="VC_LCB_video"> */}
                                  {/* <div className="VC_vid"></div> */}
                                  {/* <video muted autoPlay controls>
                                      <source src={video} type="video/mp4"></source>
                                  </video> */}
                                   {/* <div className="VC_LCB_video_base">
                                       <div className="VC_LCB_video_base_name">
                                           {val.user.name}
                                       </div>
                                       <div className="VC_LCB_video_base_icon"
                                       style={{backgroundColor: isMicMuted?"red":"blue"}}>
                                           {isMicMuted ?
                                               SVGs.microphoneBlue : SVGs.microphoneWhiteSlash
                                           }
                                       </div>
                                   </div>
                               </div>
                           ))} */}
                        </div>
                    </div>
                </div>

                {hostLeaving&&<div className="VC_live_bottom">
                  <div className="VC_live_bottom_div" style={{padding:"2rem"}}>
                    <div className="end_call" onClick={() => handleHostEnd()}>End Call</div>
                    <div className="end_call" style={{margin:"0 2rem"}} onClick={() => handleRoomDisconnection()}>Leave Call</div>
                    <div className="end_call" onClick={() => setHostLeaving(false)}>Cancel</div>
                  </div>
                </div>}

                <div className="VC_live_bottom">
                    <div className="VC_live_bottom_div">
                        <div className="VC_live_bottom_icons">
                            <div className="VC_live_icon_blue tooltip_container" style={{background:isMicMuted&&"red"}} onClick={handleMicToggle}>
                              {isMicMuted?SVGs.microphoneWhiteSlash:SVGs.microphoneWhite}
                              <div className="tooltiptext">{isMicMuted?"Unmute":"Mute"}</div>
                            </div>
                            <div className="VC_live_icon_blue tooltip_container"  style={{background:isCameraMuted&&"red"}} onClick={handleCameraToggle}>
                              {isCameraMuted?SVGs.svg_1:SVGs.videoWhite}
                              <div className="tooltiptext">{isCameraMuted?"Enable Video":"Disable Video"}</div>
                            </div>
                            {isRoomHost&&<div className="VC_live_icon_lightblue tooltip_container"  onClick={handleScreenShareToggle}>
                              {SVGs.sendSquare}
                              <div className="tooltiptext">{!isScreenSharingActive?"Share Screen":"Stop Presenting"}</div>
                            </div>}
                            {isRoomHost&&<div className="VC_live_record tooltip_container" id="record-call" onClick={handleRecording}>
                              {SVGs.recordCircleRed}
                              <div className="tooltiptext">{!recordSession?"Record":"Stop Recording"}</div>
                            </div>}
                            <div className="VC_live_icon_lightblue tooltip_container"
                            onClick={() => showSideView()}>
                              <div className="tooltiptext">Chat</div>
                              {SVGs.messageBlue}
                            </div>
                            {/* <div className="VC_live_icon_lightblue">{SVGs.ellipses}</div> */}
                        </div>
                    </div>
                    <div className="end_call" onClick={isRoomHost ? () => setHostLeaving(true) : () => handleRoomDisconnection()}>{isRoomHost?"End Call":"Leave Call"}</div>
                </div>
            </div>
        </div>
    )
}

export default VCLive;