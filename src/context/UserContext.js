import React,{createContext,useEffect,useReducer,useState} from 'react';
import { toast } from 'react-toastify';
import {decodeUserToken, getUserProfile} from "../services/userService";
export const UserContext  = createContext();


export const USER_TOKEN = "USER_TOKEN";
export const USER_PROFILE="USER_PROFILE"
export const yaarnBoxMaxToken = "yaarnBoxMaxToken";
export const LOGOUT_USER = "logout_user";

function userReducer(state,action){
switch(action.type){
    case USER_TOKEN:
        localStorage.setItem(yaarnBoxMaxToken,action.payload)
    return decodeUserToken(action.payload);
    case USER_PROFILE:
    return action.payload;
    case LOGOUT_USER:
        return {};
}
}

function UserContextProvider({children}) {

    //local user info
    const [userTokenDetails,userTokenDetailsDispatch] = useReducer(userReducer,{},function(){
        const token = localStorage.getItem(yaarnBoxMaxToken)
        if(token) return decodeUserToken(token);
        else return null;
    })

    //live user info
    const [user,userDispatch] = useReducer(userReducer,{})
    
    //p property below stands for participants
    //c property below stands for clients
    const [verifiedAndConfiguredUsers,setVerifiedAndConfiguredUsers] = useState({
        p:[],
        c:[]
    })

    const [projects,setProjects] = useState([]);

    const [transactions,setTransactions] = useState([]);

     const [participantsProjects,setParticipantsProjects] = useState([]);


    useEffect(()=>{
const token = localStorage.getItem(yaarnBoxMaxToken)
if(token){
    console.log(token)
    if (!userTokenDetails?.accountType) return;
    // if (userTokenDetails.accountType === "new") return
    getUserProfile(token,
        userTokenDetails.accountType,
        userTokenDetails?.user&&userTokenDetails?.user).then(res=>{
        console.log(res)
        userDispatch({
            type:USER_PROFILE,
            payload:res.data
        })
    }).catch(err=>{
        console.log(err)
        toast.error(err.response.data ? err.response.data : err.message)
    })
}
else{
    console.log("No token!")
}
},[userTokenDetails?.token&&userTokenDetails?.token])

 

    return (
       <UserContext.Provider value={{userTokenDetails,
       userTokenDetailsDispatch,
       user,userDispatch,
       verifiedAndConfiguredUsers,
       setVerifiedAndConfiguredUsers,
       projects,setProjects,
       transactions,setTransactions,
       participantsProjects,setParticipantsProjects
       }}>
{children}
       </UserContext.Provider>
    );
}

export default UserContextProvider;