import React from "react";
import "./ParticipantsLists.css";
import { useNavigate } from "react-router-dom";
import Modal from "react-modal";
import image2 from "../../../../../../assets/Ellipse 5.png";
Modal.setAppElement("#root");

const ParticipantsLists = ({ data }) => {

    const navigate = useNavigate();
    const styles = {
        content: {
            width: "50%",
            height: "50%",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            borderRadius: "20px",
            backgroundColor: "#DDE9F6",
            boxSizing: "border-box",
            paddingTop: "0px",
            paddingBottom: "15px",
            paddingLeft: "0px",
            paddingRight: "0px",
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
                <div className="participants_modal_list">
                    <div className="PML_content_top">
                        <div className="PML_content_close"
                            onClick={closeModal}>
                            <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg"
                                fill="white" width="20" height="20"
                                xmlnsXlink="http://www.w3.org/1999/xlink"
                                style={{ color: "white" }} x="0px" y="0px"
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
                        <div className="PML_content_title">Participants</div>
                    </div>
                    <div className="PML_content">
                        <ul className="PML_lists">
                            {console.log(data)}
                            {data.map((val, idx) => (
                                <li className="PML_list" key={idx}>
                                    <div className="PML_list_div">
                                        {/* <img src={val.img} /> */}
                                        <img className={val?.participant?.image_url && "img-border-radius"} src={val?.participant?.image_url ? val?.participant?.image_url : image2} />
                                        <span className="PML_span">{val?.participant?.user?.name
                                            ?
                                            val?.participant?.user?.name
                                            :
                                            "User name"}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </Modal>
        </>
    )
}

export default ParticipantsLists;