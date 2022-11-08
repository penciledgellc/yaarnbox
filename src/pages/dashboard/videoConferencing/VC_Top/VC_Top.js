import React,{useContext,useState,useEffect,useRef} from "react";
import zoom from "../../../../assets/zoom.png";
// import MrUyi from "../../../../../assets/mr_uyi.png";
import Oluseyi from "../../../../assets/Oluseyi.png";
// import Ibukun from "../../../../../assets/Ibukun.png";
// import Paul from "../../../../../assets/Paul.png";
// import Lady from "../../../../../assets/Lady.png";
import SVGs from "../../../../assets/SVGs";
import "./VC_Top.css";
import { UserContext } from "../../../../context/UserContext";
import { MeetingContext } from "../../../../context/MeetContext";
import Modal from 'react-modal';
import { getParticipantsEmail,  getParticipantsUsers, inviteUserToProject } from "../../../../services/userService";
import { toast } from "react-toastify";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import * as  xlsx from "xlsx";
import CountDownTimer from "../VC_Main/CountDownTimer";
import { roomDuration } from "../VC";

export const customStyles = {
    content: {
      top: '50%',
      left: '50%',
      right: 'auto',
      bottom: 'auto',
      marginRight: '-50%',
      width:"70%",
      height:"70%",
      transform: 'translate(-50%, -50%)',
      borderRadius: "10px",
      overflowY:"scroll",
      padding:"40px"
    },
    
    overlay: {
      background: "rgba(0, 0, 0, 0.4)",
      position: "fixed",
      zIndex: "1000000"
  },
  };

const VCTop = () => {
  const location = useLocation()
    // const ParticipantsPics = [Lady,MrUyi,Paul,Ibukun,Oluseyi]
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
const {roomId,moderator,projectTitle,participants,isRoomHost} = useSelector(state=>state.meet)
const [users,setUsers] = useState([]);
const [selectedUsers,setSelectedUsers] = useState([])
const [email,setEmail] = useState('')
const [loadingSearch,setLoadingSearch] = useState(false)
const [loadingInvite,setLoadingInvite] = useState(false)
const [filteredUsers,setFilteredUsers] =useState([])
const [loading,setLoading]=useState(false)
const inputRef = useRef();
const dropdownRef = useRef();
const urlProviders = [".com",".net",".ng",".ru",".co.uk",".fr",".br",".in",".org"];
const [inviteMethod,setInviteMethod] = useState({
    email:true,
    categories:false,
    csv:false
});

const [category,setCategory] = useState({
    age:false,
    gender:false,
    industry:false
})

const {state} = useLocation()

const ageBracket = ["36 and Above","25-30","31-35","19-24","Below 18"]
const gender = ["Male","Female"]
const industry = ["Industrial and Consumer Goods",
 "Technology, Media, and Telecommunication",
  "Healthcare & Pharmaceuticals", "Power & Utilities", 
"Financial Services", "Agriculture", "Oil & Gas"]


useEffect(()=>{
    if(userTokenDetails?.token && isRoomHost){
        getParticipantsUsers(userTokenDetails?.token).then(res=>{
           console.log(res)
           setUsers(res.data) 
        }).catch(err=>{
            console.log(err)
        })
    }
    },[])

const date = new Date();

const am_pm_value = [`${date.getHours()}:${date.getMinutes()} AM`, `${date.getHours()}:${date.getMinutes()} PM`];

const getTime = () => {
    const hr  = date.getHours()
            if(hr < 12) return 0;
            else if(hr >= 12 && hr < 17) return 1;
            else if(hr >= 17 && hr < 21) return 1;
            else return 1;
        }

        const am_pm = am_pm_value[getTime()];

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

function handleSelectChange_1({target:{value}}){
    setSelectedUsers([])
    setFilteredUsers([])
    switch(value){
        case "email": 
        if(category.age) setCategory({age:false,gender:false,industry:false})
        if(category.gender) setCategory({age:false,gender:false,industry:false})
        if(category.industry) setCategory({age:false,gender:false,industry:false})
   setInviteMethod({email:true,csv:false,categories:false})
   break;
   case "categories":
    if(category.age) setCategory({age:false,gender:false,industry:false})
    if(category.gender) setCategory({age:false,gender:false,industry:false})
    if(category.industry) setCategory({age:false,gender:false,industry:false})
    setInviteMethod({email:false,csv:false,categories:true})
    break;
case "csv":
    if(category.age) setCategory({age:false,gender:false,industry:false})
    if(category.gender) setCategory({age:false,gender:false,industry:false})
    if(category.industry) setCategory({age:false,gender:false,industry:false})
    setInviteMethod({email:false,csv:true,categories:false})
    break;
default:
    return null;
}
}

function handleCategoryChange({target:{value}}){
    setSelectedUsers([])
    setFilteredUsers([])
switch (value) {
case "age":
    if(category.gender) setCategory({age:false,gender:false,industry:false})
    if(category.industry) setCategory({age:false,gender:false,industry:false})
    setCategory({age:true,gender:false,industry:false})
    break;
case "gender":
    if(category.age) setCategory({age:false,gender:false,industry:false})
    if(category.industry) setCategory({age:false,gender:false,industry:false})
    setCategory({age:false,gender:true,industry:false})
    break;
case "industry":
    if(category.age) setCategory({age:false,gender:false,industry:false})
    if(category.gender) setCategory({age:false,gender:false,industry:false})
    setCategory({age:false,gender:false,industry:true})
    break;
default:
    return null;
}
}

function handleAgeChange({target:{value}}){
    setFilteredUsers([])
    setSelectedUsers([])
    if(!ageBracket.includes(value)) return toast.info("Invalid age range!")
    const displayUser =users.filter(user=>user.ageGroup===value)
   if(displayUser.length>0){
    let copiedData =[]
    displayUser.map(value=>{
        copiedData.push({name:value.user.name,email:value.user.email})
    })
    setFilteredUsers([...filteredUsers,...copiedData])
   }else{
return toast.info("No user found!")
   }
}

function handleGenderChange({target:{value}}){
    setFilteredUsers([])
    setSelectedUsers([])
    if(!gender.includes(value)) return toast.info("Invalid gender!")
const displayUser= users.filter(user=>user.gender===value)
if(displayUser.length>0){
    console.log("displayUser-->",displayUser)
    let copiedData =[]
    displayUser.map(value=>{
        copiedData.push({name:value.user.name,email:value.user.email})
    })
    setFilteredUsers([...filteredUsers,...copiedData])
}else{
return toast.info("No user found!")
}
}

function handleindustryChange({target:{value}}){
    setFilteredUsers([])
    setSelectedUsers([])
    if(!industry.includes(value)) return toast.info("Invalid industry!") 
    const displayUser =users.filter(user=>user.industry===value)
    if(displayUser.length>0){
        let copiedData =[]
    displayUser.map(value=>{
        copiedData.push({name:value.user.name,email:value.user.email})
    })
    setFilteredUsers([...filteredUsers,...copiedData])
    }else{
 return toast.info("No user found!")
    }
}

const handleInputChange_2 = (e) =>{
    e.preventDefault();
    if (e.target.files) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const data = e.target.result;
            const workbook = xlsx.read(data, { type: "array" });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            const json = xlsx.utils.sheet_to_json(worksheet);
            console.log(json);
            setSelectedUsers(json)
        };
        reader.readAsArrayBuffer(e.target.files[0]);
    }
}

function handleSelectedUsers(user){
    if(!selectedUsers.find(x=>x.email===user.email)){
        setSelectedUsers([...selectedUsers,user])
        // const remainUser = filteredUsers.filter(x=>x.email!==user.email)
        // setFilteredUsers(remainUser)
          }
}

const filterList = (val) => {
    const updateLists = selectedUsers.filter(x => x.email !== val.email);
    setSelectedUsers(updateLists);
}

const handleInputChange_1 = ({target:{value}}) => {
    const email = String(value).toString()
    const checkEmail = selectedUsers.find(x=>x.email===email)
    if((email.includes('@'))&&(urlProviders.find(x => email.includes(x)))){
        setSelectedUsers([...selectedUsers,{email}]);
        inputRef.current.value = "";}
    if(email.includes(",")){
        const data = email.split(",")
        let copiedData =[]

        data.map(user=>{
            if((user.includes('@')&& (urlProviders.find(x => user.includes(x))))){
                copiedData.push({email:user})
            }
        })
           

 setSelectedUsers([...selectedUsers,...copiedData])
 inputRef.current.value = "";
    }
}

const  options = { weekday:  'long',
year:  'numeric',
month:  'long',
day:  'numeric' };

console.log(state.projectId)
function handleInvite(){
    setLoading(true)
if(selectedUsers.length==0 && inviteMethod.csv){
setLoading(false)
 return toast.info('Upload a file!')
}

if(selectedUsers.length==0 && inviteMethod.email){
    setLoading(false)
     return toast.info('Enter participants email address!')
    }

    if(selectedUsers.length==0 && inviteMethod.categories){
        setLoading(false)
         return toast.info('Add email address!')
        }
    if(!state.projectId){ 
        setLoading(false)
        return toast.error('Project not found!')}
    else {
        if(userTokenDetails?.token){
        inviteUserToProject(roomId,selectedUsers,state.projectId,userTokenDetails?.token).then(res=>{
            console.log(res.data)
            toast.success(res.data)
            setLoading(false)
            setFilteredUsers([])
            setSelectedUsers([])
            setInviteMethod({
                email:true,
                categories:false,
                csv:false
            })
            closeModal()
        }).catch(err=>{
            toast.error(err.response.data)
            setLoading(false)
        })
    }
    setLoading(false)
    }
}

const host = participants.find(user=>user.isRoomHost)
const notHostParticipants = participants.filter(user=>!user.isRoomHost);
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
                            <span className="date">{date.toLocaleDateString('en-US',options)}  | {am_pm}</span>
                    {isRoomHost&&<CountDownTimer duration={roomDuration(state?.duration ? state.duration : 0).data}/>}
                        </div>
                    </div>
                    <div className="VC_top_right">
                        <div className="VC_top_pics">
                            <div className="participants_pics">
                                {notHostParticipants.slice(0, 4).map((val, idx) => (
                                    <div className="participant_pic" key={idx}>
                                      {val.image?<img src={val.image} />:<i class="fa fa-user" aria-hidden="true"></i>}
                                    </div>
                                ))}
                                {participants.length > 4 &&
                                    <div className="participant_pic others">
                                        {`+${participants.length-4}`}
                                    </div>
                                }
                            </div>
                            <div className="moderator">
                                <div className="moderator_pic">  {!host?.image?<i class="fa fa-user" style={{margin:"10px auto"}} aria-hidden="true"></i>:<img src={host.image} alt="" />}</div>
                                <div className="moderator_txts">
                                    <span className="moderator_name">{moderator}</span>
                                    <span className="moderator_desc">Moderator</span>
                                </div>
                            </div>
                        </div>

                      {isRoomHost&& <div className="add_participants" onClick={openModal}>
                            <span>Add Participants</span>
                            {SVGs.addParticipant}
                        </div>}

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

<select onChange={handleSelectChange_1} className="invite-select-users">
                <option value="email">By email</option>
                <option value="categories">By Categories</option>
                <option value="csv">Upload csv</option>
            </select>

            {inviteMethod.email&&
            <>
            <input
            ref={inputRef}
            onChange={handleInputChange_1}
            placeholder="Enter user's email address or enter multiple seperated by commas"
             type="email"
                    multiple/>
                    <br/>
                    <br/>
                    </>
                    }

{inviteMethod.categories&&<select onChange={handleCategoryChange} className="invite-select-users">
          <option>Select Category</option>
                <option value="age">Age</option>
                <option value="gender">Gender</option>
                <option value="industry">industry</option>
            </select>}

            {category.age && inviteMethod.categories ?<select className="invite-select-users" onChange={handleAgeChange}>
            <option>Select Age Bracket</option>
                <option value="36 and Above">36 and Above</option>
                <option value="25-30">25-30</option>
                <option value="31-35">31-35</option>
                <option value="19-24">19-24</option>
                <option value="Below 18">Below 18</option>
            </select>:null}

            {category.gender && inviteMethod.categories ? <select className="invite-select-users" onChange={handleGenderChange}>
            <option>Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            </select>:null}

            {category.industry && inviteMethod.categories ? <select className="invite-select-users" onChange={handleindustryChange}>
                <option>Select industry</option>
                <option value={"Industrial and Consumer Goods"}>Industrial and Consumer Goods</option>
                <option value={"Technology, Media, and Telecommunication"}>Technology, Media, and Telecommunication</option>
                <option value={"Healthcare & Pharmaceuticals"}>Healthcare &#38; Pharmaceuticals</option>
                <option value={"Power & Utilities"}>Power &#38; Utilities</option>
                <option value={"Financial Services"}>Financial Services</option>
                <option value={"Agriculture"}>Agriculture</option>
                <option value={"Oil & Gas"}>Oil &#38; Gas</option>
            </select>:null}



            {inviteMethod.csv&&<>
            <span className="report_small_txt">
               Upload a csv file containing the emails of the participants you want on this project. 
               preview a valid csv file <a href="https://yaarnbox.s3.amazonaws.com/email.xlsx" download="Email Sample.xlsx">Preview</a>
            </span>

                    <input
                    className="invite-select-users"
                    disabled={loading}
                    type="file"
                    ref={inputRef}
                    onChange={handleInputChange_2} 
                    />
</>}

            {selectedUsers.length>0&&<div  className="invite-section-1">
      {selectedUsers.map(user=>
      <div className="email-container">
            <span>{user.email}</span>
           <span onClick={()=>filterList(user)}> <i class="fa fa-times-circle fa-2x" aria-hidden="true"></i></span>
      </div>
      )}
      </div>}

            {filteredUsers.length>=1&&
<div className="invite-section-2">
{/* <input value={email} 
disabled={loadingSearch}
onChange={e=>setEmail(e.target.value)}/>
 <button disabled={loadingSearch} 
 onClick={handleEmailSearch}>{loadingSearch && !loadingInvite?"Please wait...":"Search"}</button> */}
<br/>


<div className="emails-list">
<p>Search results: </p>
{filteredUsers.map(user=>
      <span style={{cursor:'pointer'}} onClick={()=>handleSelectedUsers(user)}>{user.email}</span>
      )}
</div>
</div>}
 
<br/>
{selectedUsers.length>=1&& <button className="invt-btn" onClick={handleInvite} disabled={loading}>{loading?"Please wait...":"Invite Now"}</button>}
      
      </Modal>
        </>
    )
}

export default VCTop;