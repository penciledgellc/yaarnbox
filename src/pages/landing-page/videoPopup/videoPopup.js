import React from "react";
import "./videoPopup.css";
import vid from "../../../assets/vid.mp4";
import { useNavigate } from "react-router-dom";
import Modal from "react-modal";
Modal.setAppElement("#root");

const VideoPopup = () => {

    const navigate = useNavigate();
    const styles= {
        content: {
            width: "50%",
            height: "400px",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            borderRadius: "20px",
            backgroundColor: "#DDE9F6",
            boxSizing: "border-box",
            paddingTop: "0px",
            paddingBottom: "0px",
            paddingLeft: "0px",
            paddingRight: "0px",
            overflowX: "hidden",
            overflowY: "hidden",
        }
    }
    const closeModal = () => {
        navigate(-1);
    }
    return (
        <>
            <Modal
            isOpen={true}
            style={styles}
            onRequestClose={closeModal}>
                <div className="videopopup">
                    <div className="videopopup_top">
                        <div className="videopopup_close"
                        onClick={closeModal}>
                            <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" 
                            fill="black" width="20" height="20"
                            xmlnsXlink="http://www.w3.org/1999/xlink" 
                            style={{color: "black"}} x="0px" y="0px"
                            viewBox="0 0 512 512" xmlSpace="preserve">
                                <g>
                                    <g>
                                        <path d="M286.17,256L505.752,36.418c8.331-8.331,8.331-21.839,0-30.17c-8.331-8.331-21.839-8.331-30.17,0L256,225.83L36.418,6.248
                                            c-8.331-8.331-21.839-8.331-30.17,0c-8.331,8.331-8.331,21.839,0,30.17L225.83,256L6.248,475.582
                                            c-8.331,8.331-8.331,21.839,0,30.17c8.331,8.331,21.839,8.331,30.17,0L256,286.17l219.582,219.582
                                            c8.331,8.331,21.839,8.331,30.17,0c8.331-8.331,8.331-21.839,0-30.17L286.17,256z"/>
                                    </g>
                                </g>
                            </svg>
                        </div>
                        <div className="videopopup_title">How It Works</div>
                    </div>
                    <div className="videopopup_content">
                        <video controls>
                            <source src={vid} type="video/mp4"></source>
                        </video>
                    </div>
                </div>
            </Modal>
        </>
    )
}

export default VideoPopup;