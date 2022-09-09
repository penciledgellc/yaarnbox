import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { meetActions, MeetingContext } from '../context/MeetContext';
import { UserContext } from '../context/UserContext';
import { joinRoomMeeting } from '../services/userService';

const HomePage = () => {
    const {userTokenDetails} = useContext(UserContext)
    const {meetDispatch} = useContext(MeetingContext)
    const [meetId,setMeetId] = useState('')
const navigate = useNavigate()

function navigateUser(){
if(userTokenDetails?.accountType==="client"){
    meetDispatch({
        type:meetActions.SET_IS_ROOM_HOST,
        payload:true
    })
    meetDispatch({
        type:meetActions.SET_IDENTITY,
        payload:"Godwin"
    })
    return navigate("/meeting?host=true")
}else{
    meetDispatch({
        type:meetActions.SET_IS_ROOM_HOST,
        payload:false
    })
    meetDispatch({
        type:meetActions.SET_IDENTITY,
        payload:"Dillion"
    })

    console.log(userTokenDetails?.token)
joinRoomMeeting(meetId,userTokenDetails?.token).then(res=>{
    meetDispatch({
        type:meetActions.SET_ROOM_ID,
        payload:meetId
     })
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
        </> 
    );
}
 
export default HomePage;