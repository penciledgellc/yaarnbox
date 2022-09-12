import React, { useContext, useEffect ,useState} from "react";
import SVGs from "../../../../assets/SVGs";
import { useNavigate, useParams } from "react-router-dom";
import "./VCLive.css";
import * as webRTCHandler from "../../../../utils/webRTCHandler";
import Video from "./Video";
import { MeetingContext,meetActions } from "../../../../context/MeetContext";
import { toggleMic,toggleCamera } from "../../../../utils/webRTCHandler";
import { useDispatch, useSelector } from "react-redux";
import { setShowGallery } from "../../../../store/meeting";
import { disconnectUser } from "../../../../utils/wss";

const constraints = {
    audio: false,
    video: true,
  };
const VCLive = ({showSide, showSideView }) => {
    const {socketId,participants,showGallery} = useSelector(state=>state.meet)
    const navigate = useNavigate();
    const {meetId} = useParams()

    const [screenSharingStream, setScreenSharingStream] = useState(null);
    const [isScreenSharingActive, setIsScreenSharingActive] = useState(false);
    const [isMicMuted,setIsMicMuted] = useState(false);
    const [isCameraMuted,setIsCameraMuted] = useState(false);
    // const [showGallery, setShowGallery] = useState(true);     
const dispatch = useDispatch()

    const handleScreenShareToggle = async () => {
      setIsScreenSharingActive(!isScreenSharingActive)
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
            // execute here function to switch the video track which we are sending to other users
          }
        } else {
          setIsScreenSharingActive(!isScreenSharingActive)
          webRTCHandler.toggleScreenShare(isScreenSharingActive);
          setIsScreenSharingActive(false);
    
          // stop screen share stream
          screenSharingStream.getTracks().forEach((t) => t.stop());
          setScreenSharingStream(null);
        }
      };

const handleMicToggle = () => {
setIsMicMuted(!isMicMuted)
 toggleMic(isMicMuted)
}

const handleCameraToggle = () => {
  setIsCameraMuted(!isCameraMuted)
  toggleCamera(isCameraMuted)
}



const data  = [1,2,3,4,5,6,7,8,9,1,2,3,4,5,6,7,8,9]

const handleRoomDisconnection = () => {
  const siteUrl = window.location.origin;
  window.location.href = siteUrl;
  disconnectUser()
};

const notHostParticipants = participants.filter(user=>!user.isRoomHost)

    return ( 
        <div 
        className={`VC_live_container${showSide?"_hide":""}`}>
            <div className="VC_live_wrapper">
                <div className="VC_live_content">
                    <div className={`VC_Live_video${showGallery?"":"_full"}`}>
                        <div className="full_video_toggler"
                        onClick={() => setShowGallery(!showGallery)}>
                            {SVGs.maximizer}
                        </div>

                        {isScreenSharingActive&& <Video socketId={socketId} stream={screenSharingStream}/>}

                        <div className="full_video_absolute_base">
                            {/* add current user or moderator name here */}
                            <div className="full_video_bearer_name">Paul</div>
                        </div>
                    </div>
                    {showGallery && <div className="VC_live_content_base">
                        <div className="VC_LCB_overflow"
                        style={{width: `calc(${ notHostParticipants.length} * 300px)`}}>
                            {/* { notHostParticipants.map((val, idx) => ( */}
                                <div className="VC_LCB_video"  id="VC_LCB_video">
                                    {/* <video muted autoPlay controls>
                                        <source src={video} type="video/mp4"></source>
                                    </video> */}
                                    <div className="VC_LCB_video_base">
                                        <div className="VC_LCB_video_base_name">
                                            {""}
                                        </div>
                                        <div className="VC_LCB_video_base_icon"
                                        style={{backgroundColor: "" ?"red":"blue"}}>
                                            {"" ?
                                                SVGs.microphoneBlue : SVGs.microphoneWhiteSlash
                                            }
                                        </div>
                                    </div>
                                </div>
                            {/* ))} */}
                        </div>
                    </div>}
                </div>
                <div className="VC_live_bottom">
                    <div className="VC_live_bottom_div">
                        <div className="VC_live_bottom_icons">
                            <div className="VC_live_icon_blue" style={{background:isMicMuted&&"red"}} onClick={handleMicToggle}>{isMicMuted?SVGs.microphoneWhiteSlash:SVGs.microphoneWhite}</div>
                            <div className="VC_live_icon_blue"  style={{background:isCameraMuted&&"red"}} onClick={handleCameraToggle}>{isCameraMuted?SVGs.videoBlackSlash:SVGs.videoWhite}</div>
                            <div className="VC_live_icon_lightblue" onClick={handleScreenShareToggle}>{SVGs.sendSquare}</div>
                            <div className="VC_live_record">{SVGs.recordCircleRed}</div>
                            <div className="VC_live_icon_lightblue"
                            onClick={() => showSideView()}>{SVGs.messageBlue}</div>
                            {/* <div className="VC_live_icon_lightblue">{SVGs.ellipses}</div> */}
                        </div>
                    </div>
                    <div className="end_call" onClick={handleRoomDisconnection}>End Call</div>
                </div>
            </div>
        </div>
    )
}

export default VCLive;