import React, { useContext, useState, useEffect } from "react";
import "./Wallet.css";
import coin from "../../../assets/coin.png";
import { Link } from "react-router-dom";
import Modal from 'react-modal';
import { customStyles } from "../../dashboard/videoConferencing/VC_Side/Chats/Privatechat/Privatechat";
import { redeemHistory, redeemPoints } from "../../../services/userService";
import { UserContext, USER_PROFILE } from "../../../context/UserContext";
import { toast } from "react-toastify";
import usePagination from "../../../hooks/usePagination";
import PaginateButton from "./PaginateButton";


const Wallet = ({ full }) => {



    Modal.setAppElement('#root');
    const [details, setDetails] = useState({ amount: "", phone: "" })

    const { userTokenDetails, user, userDispatch } = useContext(UserContext)

    const [loading, setLoading] = useState(false);
    const [modalOpen, setModalOpen] = React.useState(false);

    const openModal = () => setModalOpen(true)

    const closeModal = () => setModalOpen(false)
    const [history, setHistory] = useState([])

    useEffect(() => {
        if (userTokenDetails?.token) {
            redeemHistory(userTokenDetails?.token).then(res => {
                console.log(res)
                setHistory(res.data)
            }).catch(err => {
                console.log(err)
                toast.error(err.response.data)
            })
        }
    }, [])

    const handleRedeemPoints = () => {
        setLoading(true)
        if (!details.amount || !details.phone) {
            setLoading(false)
            return toast.error("All fields are required!")}
        if (userTokenDetails?.token) {
            redeemPoints(userTokenDetails?.token, details).then(res => {
                userDispatch({
                    type: USER_PROFILE,
                    payload: res.data
                })
                setDetails({ amount: 0, phone: 0 })
                setLoading(false)
                closeModal()
                return toast.success('Points redeemed successfully!')
            }).catch(err => {
                setLoading(false)
                return toast.error(err.response.data)
            })
        }
    }
    const rowsPerPage = 4;
    const [page, setPage] = useState(1)
    const { slice, range } = usePagination(history, page, rowsPerPage)
    return (
        <>
            <div className={full ? "user_wallet" : "user_wallet_full"}>
                <div className="user_wallet_wrapper">
                    <div className="user_wallet_content">
                        <h1>My Wallet</h1>
                        <span className="big" style={{ marginTop: "10px", color: "#8E8E8E" }}>
                            Our reward system is in points redeemable in cash and kind
                        </span>
                        <div className="user_wallet_main_contents" style={{ marginTop: "15px" }}>
                            <div className="user_wallet_main_content">
                                <div className="user_wallet_main_content_div">
                                    <div className="user_wallet_sys">
                                        <div className="user_wallet_points">
                                            <span className="wallet_points_txt">{user?.user?.points
                                                ? user?.user?.points : "0"}</span>
                                            <span className="points_earned">Points earned</span>
                                            <Link to="#" className="redeem_points_link"
                                                style={{ textDecoration: "none" }} onClick={openModal}>Redeem Now</Link>

                                        </div>
                                        <div className="base_coin_imgs">
                                            <img src={coin} className="rotate_img" />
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
                                                        stroke="#AAAAAA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </div>
                                        </div>

                                      {slice.length===0 ? <div className="withdrawal_history_div" style={{background:slice.length===0&&"#F2F2F2"}}></div>
                                       : <div className="withdrawal_history_div" >
                                            <table>
                                                <thead>
                                                    <tr>
                                                        <th>ID</th>
                                                        <th>Amount</th>
                                                        <th>Network</th>
                                                        <th>Phone</th>
                                                        <th>Date</th>
                                                    </tr>
                                                </thead>

                                                <tbody>
                                                    {slice.map((h,idx) => (
                                                        <tr key={idx}>
                                                            <td>{h._id.substring(0,10)}</td>
                                                            <td>{h.amount}</td>
                                                            <td>{h.network}</td>
                                                            <td>{h.phone}</td>
                                                            <d>{h.date.substring(0,10)}</d>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>

                                            <PaginateButton
                                                range={range}
                                                slice={slice}
                                                setPage={setPage}
                                                page={page}
                                            />
                                        </div>}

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
                    <input type="number" required placeholder="Enter amount" disabled={loading} value={details.amount} onChange={e => setDetails({ ...details, amount: e.target.value })} />
                    <input type="number" disabled={loading} required placeholder="Enter mobile number" value={details.phone} onChange={e => setDetails({ ...details, phone: e.target.value })} />
                    <button disabled={loading} onClick={handleRedeemPoints}>{loading ? "Please wait..." : "Proceed"}</button>
                </div>
            </Modal>
        </>
    )
}

export default Wallet;