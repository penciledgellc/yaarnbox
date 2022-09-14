import React,{useContext, useState} from "react";
import zoom from "../../../../assets/zoom.png";
// import MrUyi from "../../../../assets/mr_uyi.png";
import Oluseyi from "../../../../assets/Oluseyi.png";
// import Ibukun from "../../../../assets/Ibukun.png";
// import Paul from "../../../../assets/Paul.png";
// import Lady from "../../../../assets/Lady.png";
import SVGs from "../../../../assets/SVGs"; 
import "./VC_Top.css";
import { UserContext } from "../../../../context/UserContext";
import { MeetingContext } from "../../../../context/MeetContext";
import Modal from 'react-modal';
import { getParticipantsEmail, inviteUserToProject } from "../../../../services/userService";
import { toast } from "react-toastify";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";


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
const {user:userInfo,userTokenDetails} = useContext(UserContext)
const {roomId,moderator,projectTitle} = useSelector(state=>state.meet)
// console.log(user)

const emails = ["ddkdkd@fmff.com",
"ddkdkd@fmff.com","ddkdkd@fmff.com","ddkdkd@fmff.com","ddkdkd@fmff.com","ddkdkd@fmff.com",
"ddkdkd@fmff.com","ddkdkd@fmff.com","ddkdkd@fmff.com","ddkdkd@fmff.com"]

const [users,setUsers] = useState([]);
const [selectedUsers,setSelectedUsers] = useState([])
const [email,setEmail] = useState('')
const [loadingSearch,setLoadingSearch] = useState(false)
const [loadingInvite,setLoadingInvite] = useState(false)

const handleEmailSearch = () => {
    setLoadingSearch(true)
getParticipantsEmail(email,userTokenDetails.token).then(res=>{
    console.log(res)
    setUsers(res.data)
    setLoadingSearch(false)
}).catch(err=>{
    console.log(err)
    toast.error(err.response.data)
    setLoadingSearch(false)
})
}

const handleInvite = () => {
    setLoadingInvite(true)
    setLoadingSearch(true)
    if(!roomId) return toast.error("Something went wrong!")
    if(selectedUsers.length==0) return toast.error("Select users!")

inviteUserToProject(roomId,selectedUsers,null,userTokenDetails.token).then(res=>{
    console.log(res)
    setLoadingInvite(false)
    setLoadingSearch(false)
    toast.success(res.data)
}).catch(err=>{
    setLoadingInvite(false)
    setLoadingSearch(false)
    toast.error(err.response.data)
})
}

const date = new Date();

const am_pm_value = [`${date.getHours()}:${date.getMinutes()} AM`, `${date.getHours()}:${date.getMinutes()} PM`];
const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturnday"]
const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]

    const getTime = () => {
const hr  = date.getHours()
        if(hr < 12) return 0;
        else if(hr >= 12 && hr < 17) return 1;
        else if(hr >= 17 && hr < 21) return 1;
        else return 1;
    }
    const am_pm = am_pm_value[getTime()];
    const dayOfTheWeek = days[date.getDay()]
    const currentMonth = months[date.getMonth()]
    const  options = { weekday:  'long',
year:  'numeric',
month:  'long',
day:  'numeric' };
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
                            <h1>{projectTitle}</h1>
                            {/* <span className="date">{currentMonth} {dayOfTheWeek}, {date.getFullYear()} | {am_pm} </span> */}
                            <span className="date">{date.toLocaleDateString('en-US',options)}  | {am_pm}</span>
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
                                    <span className="moderator_name">{moderator}</span>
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
          <h1 className="invite-header">Invite Participants</h1>

      <div  className="invite-section-1">
      {selectedUsers.length===0 && <span style={{padding:"10px"}}>No Participants</span>}
      {selectedUsers.map(user=>
      <div className="email-container">
            <span>{user.email}</span>
            <i>X</i>
      </div>
      )}
      </div>

<div className="invite-section-2">
<input value={email} 
disabled={loadingSearch}
onChange={e=>setEmail(e.target.value)}/> <button disabled={loadingSearch} onClick={handleEmailSearch}>{loadingSearch && !loadingInvite?"Please wait...":"Search"}</button>
<br/>

{users.length>=1? 
<div className="emails-list">
<p>Search results: </p>
{users.map(user=>
      <span style={{cursor:'pointer'}} onClick={()=>{
        if(!selectedUsers.find(x=>x.email===user.email)){
      setSelectedUsers([...selectedUsers,user])
        }
      }
      }>{user.email}</span>
      )}
</div>: <span
style={{textAlign:"center", margin:"20 auto"}}
>No participants</span>}
     
</div>
 
<br/>
{selectedUsers.length>=1&& <button className="invt-btn" onClick={handleInvite} disabled={loadingInvite}>{loadingInvite?"Please wait...":"Invite Now"}</button>}
      
      </Modal>
        </>
    )
}

export default VCTop;