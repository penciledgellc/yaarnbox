import React,{useContext} from "react";
import zoom from "../../../../assets/zoom.png";
// import MrUyi from "../../../../assets/mr_uyi.png";
import Oluseyi from "../../../../assets/Oluseyi.png";
// import Ibukun from "../../../../assets/Ibukun.png";
// import Paul from "../../../../assets/Paul.png";
// import Lady from "../../../../assets/Lady.png";
import SVGs from "../../../../assets/SVGs"; 
import "./VC_Top.css";
import { UserContext } from "../../../../context/UserContext";
import Modal from 'react-modal';


const VCTop = ({ participants }) => {
    const customStyles = {
        content: {
          top: '50%',
          left: '50%',
          right: 'auto',
          bottom: 'auto',
          marginRight: '-50%',
          width:"70%",
          minHeight:"70%",
          transform: 'translate(-50%, -50%)',
          borderRadius: "10px",
          overflowY:"scroll"
        },
        
        overlay: {
          background: "rgba(0, 0, 0, 0.4)",
          position: "fixed",
          zIndex: "1000000"
      },
      };

        
  Modal.setAppElement('#root');

  const [modalOpen, setModalOpen] = React.useState(false);

//     useEffect(()=>{
// setModalOpen(true)
//     },[])
  function openModal() {
setModalOpen(true)
}

function closeModal() {
    setModalOpen(false);
  }
    // const ParticipantsPics = [Lady,MrUyi,Paul,Ibukun,Oluseyi]
const {user:userInfo} = useContext(UserContext)
// console.log(user)

const emails = ["ddkdkd@fmff.com",
"ddkdkd@fmff.com","ddkdkd@fmff.com","ddkdkd@fmff.com","ddkdkd@fmff.com","ddkdkd@fmff.com",
"ddkdkd@fmff.com","ddkdkd@fmff.com","ddkdkd@fmff.com","ddkdkd@fmff.com"]
    return (
        <>
        <div className="VC_top_container">
            <div className="VC_top_wrapper">
                <div className="VC_top_content">
                    <div className="VC_top_left">
                        <div className="zoom_pic">
                            <img src={zoom} />
                        </div>
                        <div className="VC_top_title">
                            <h1>Dano Milk Vs Peak</h1>
                            <span className="date">August 25th, 2022 | 11:00 AM </span>
                        </div>
                    </div>
                    <div className="VC_top_right">
                        <div className="VC_top_pics">
                            <div className="participants_pics">
                                {/* {participants.slice(0, 4).map((val, idx) => (
                                    <div className="participant_pic" key={idx}>
                                        <img src={val.img} />
                                    </div>
                                ))}
                                {participants.length > 4 &&
                                    <div className="participant_pic others">
                                        {`+${participants.length-4}`}
                                    </div>
                                } */}
                            </div>
                            <div className="moderator">
                                <div className="moderator_pic">
                                {/* <img src={Oluseyi} /> */}
                                </div>
                                <div className="moderator_txts">
                                    <span className="moderator_name">{userInfo?.user?.name&&userInfo?.user?.name}</span>
                                    <span className="moderator_desc">Moderator</span>
                                </div>
                            </div>
                        </div>
                        <div className="add_participants" onClick={openModal}>
                            <span>Add Participants</span>
                            {SVGs.addParticipant}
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
          <h1>invite participant</h1>

      <div  className="invite-section-1">
      {emails.map(email=>
      <div className="email-container">
            <span>{email}</span>
            <i>X</i>
      </div>
      )}
      </div>

<div className="invite-section-2">
<input /> <button>Search</button>
<br/>

<div className="emails-list">
<p>Search results: </p>
{emails.map(email=>
      <span>{email}</span>
      )}
</div>
     
</div>
 

      
      
      </Modal>
        </>
    )
}

export default VCTop;