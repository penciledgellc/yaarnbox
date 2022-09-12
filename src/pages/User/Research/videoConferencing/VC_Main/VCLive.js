import React, { useState } from "react";
import SVGs from "../../../../../assets/SVGs";
import video from "../../../../../assets/vid.mp4";
import { useNavigate } from "react-router-dom";
import "./VCLive.css";

const VCLive = ({ participants, showSide, showSideView }) => {

    const navigate = useNavigate();
    const [showGallery, setShowGallery] = useState(true);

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
                        <video muted autoPlay controls>
                            <source src={video} type="video/mp4"></source>
                        </video>
                        <div className="full_video_absolute_base">
                            <div className="full_video_bearer_name">Paul</div>
                        </div>
                    </div>
                    {showGallery && <div className="VC_live_content_base">
                        <div className="VC_LCB_overflow"
                        style={{width: `calc(${participants.length} * 300px)`}}>
                            {participants.map((val, idx) => (
                                <div className="VC_LCB_video" key={idx}>
                                    <div className="VC_vid"></div>
                                    {/* <video muted autoPlay controls>
                                        <source src={video} type="video/mp4"></source>
                                    </video> */}
                                    <div className="VC_LCB_video_base">
                                        <div className="VC_LCB_video_base_name">
                                            {val.Name}
                                        </div>
                                        <div className="VC_LCB_video_base_icon"
                                        style={{backgroundColor: val.isMuted?"red":"blue"}}>
                                            {val.isMuted ?
                                                SVGs.microphoneBlue : SVGs.microphoneWhiteSlash
                                            }
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>}
                </div>
                <div className="VC_live_bottom">
                    <div className="VC_live_bottom_div">
                        <div className="VC_live_bottom_icons">
                            <div className="VC_live_icon_blue">{SVGs.microphoneWhite}</div>
                            <div className="VC_live_icon_blue">{SVGs.videoWhite}</div>
                            <div className="VC_live_icon_lightblue">{SVGs.sendSquare}</div>
                            <div className="VC_live_record">{SVGs.recordCircleRed}</div>
                            <div className="VC_live_icon_lightblue"
                            onClick={() => showSideView()}>{SVGs.messageBlue}</div>
                            {/* <div className="VC_live_icon_lightblue">{SVGs.ellipses}</div> */}
                        </div>
                    </div>
                    <div className="end_call" onClick={() => navigate("/dashboard/projects")}>End Call</div>
                </div>
            </div>
        </div>
    )
}

export default VCLive;