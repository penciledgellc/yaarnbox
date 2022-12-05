import React, { useContext, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { meetActions, MeetingContext } from '../context/MeetContext';
import { UserContext } from '../context/UserContext';
import { joinRoomMeeting } from '../services/userService';
import { setIsRoomHost, setRoomId } from '../store/meeting';
import SVGs from '../assets/SVGs'; 

const HomePage = () => {
    const {userTokenDetails} = useContext(UserContext)
   // const {meetDispatch} = useContext(MeetingContext)
    const [meetId,setMeetId] = useState('')
const navigate = useNavigate()
const dispatch = useDispatch()

function navigateUser(){
if(userTokenDetails?.accountType==="client"){
    dispatch(setIsRoomHost(true))
    return navigate("/meeting?host=true")
}else{
    dispatch(setIsRoomHost(false))

    console.log(userTokenDetails?.token)
joinRoomMeeting(meetId,userTokenDetails?.token).then(res=>{
 dispatch(setRoomId(meetId))
     return navigate("/join-meeting")
}).catch(err=>{
return toast.error(err.response.data)
})

}

    }
    return ( 
        <>
            {userTokenDetails?.accountType==="client"&&<button onClick={()=>navigateUser()}>Create Meeting</button>}
            {userTokenDetails?.accountType==="participant"&&<>
               <input placeholder='Enter meeting id'
               value={meetId}
                onChange={(e)=>setMeetId(e.target.value)}/>
               <button onClick={()=>navigateUser()}>Join Meeting</button> 
            </>}

            <div>{SVGs.svg_2}</div>
        </> 
    );
}
 
export default HomePage;