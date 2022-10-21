import React, { useState } from "react";
import "./Wallet.css";
import coin from "../../../assets/coin.png";
import { Link } from "react-router-dom";
import Modal from 'react-modal';
import { customStyles } from "../../dashboard/videoConferencing/VC_Side/Chats/Privatechat/Privatechat";


const Wallet = ({ full }) => {
    Modal.setAppElement('#root');

    const [modalOpen, setModalOpen] = React.useState(false);

     const openModal = () => setModalOpen(true)

const closeModal = () => setModalOpen(false)

const [details,setDetails] = useState({amount:0,phone:0})
    
    return (
        <>
        <div className={full ? "user_wallet" : "user_wallet_full"}>
            <div className="user_wallet_wrapper">
                <div className="user_wallet_content">
                    <h1>My Wallet</h1>
                    <span className="big" style={{marginTop: "10px", color: "#8E8E8E"}}>
                        Our reward system is in points redeemable in cash and kind
                    </span>
                    <div className="user_wallet_main_contents" style={{marginTop: "15px"}}>
                        <div className="user_wallet_main_content">
                            <div className="user_wallet_main_content_div">
                                <div className="user_wallet_sys">
                                    <div className="user_wallet_points">
                                        <span className="wallet_points_txt">598</span>
                                        <span className="points_earned">Points earned</span>
                                        <Link to="#" className="redeem_points_link"
                                        style={{textDecoration: "none"}} onClick={openModal}>Redeem Now</Link>
                                        
                                    </div>
                                    <div className="base_coin_imgs">
                                        <img src={coin} className="rotate_img" />8
                                        <img src={coin} />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="user_wallet_main_content">
                            <div className="user_wallet_main_content_div">
                                <div className="withdrawal_history">
                                    <div className="withdrawal_history_top">
                                        <span className="wallet_semibold">
                                            Withdrawal History
                                        </span>
                                        <div className="wallet_all">
                                            <span>All</span>
                                            <svg width="20" height="20" viewBox="0 0 22 22"
                                            fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M1 2.48148C1 2.48148 3.85714 1 11 1C18.1429 1 21 2.48148 21 2.48148L13.1429 12.1111V18.7778L8.85714 21V12.1111L1 2.48148Z" 
                                                stroke="#AAAAAA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg>
                                        </div>
                                    </div>
                                    <div className="withdrawal_history_div"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <Modal
        isOpen={modalOpen}
        // onAfterOpen={afterOpenModal}
        onRequestClose={closeModal}
        style={customStyles}
        contentLabel="Example Modal"    
      >
      <div className="redeem-container">
<h3 className="redeem-header">Enter your details below</h3>
<input type="number" required placeholder="Enter amount" value={details.amount} onChange={e=>setDetails({...details,amount:e.target.value})}/>
<input type="number" required  placeholder="Enter mobile number"  value={details.phone} onChange={e=>setDetails({...details,phone:e.target.value})}/>
<button>Proceed</button>
</div>
      </Modal>
        </>
    )
}

export default Wallet;