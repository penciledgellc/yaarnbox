import React,{useState,useContext,useEffect} from 'react';
import {createSubAccount} from "../../../../../services/userService";
import {toast} from "react-toastify";
import { UserContext } from '../../../../../context/UserContext';
import {useNavigate} from "react-router-dom";

const SubAccount = () => {

  const [user,setUser] = useState({name:"",email:"",password:""})
const {userTokenDetails} = useContext(UserContext)
const [loading,setLoading] = useState(false);

const navigate = useNavigate()

useEffect(()=>{
if(userTokenDetails?.user && userTokenDetails?.accountType==="client") return navigate("/client/dashboard/settings")
},[])

const handleChange = ({target:{name,value}}) =>{
  setUser({
    ...user,
    [name]: value
  })
}

    const createAccount = () =>{
      if(userTokenDetails?.token){
        setLoading(true)
        const token = userTokenDetails?.token;
        createSubAccount(user,token).then(res=>{
setLoading(false)
toast.success('Successfully created account')
setUser({name:"",email:"",password:""})
if(res.data){
  const url = window.URL.createObjectURL(new Blob([`name:${res.data.name}\nemail:${res.data.email}\npassword:${res.data.password}`]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${user.name}-admin-details.txt`);
  document.body.appendChild(link);
  link.click();
}
        }).catch(err=>{
          setLoading(false)
          toast.error(err.response.data)
        })
      }
    }

    return (
        <>
        <div className="create-subaccount-container">
        <h1>Create Admin</h1>
        <input name="name" value={user.name} onChange={handleChange} placeholder="Name"/>
        <input name="email" type="email" value={user.email} onChange={handleChange} placeholder="Email"/>
        <input name="password" value={user.password} onChange={handleChange} placeholder="Password"/>
        <button disabled={loading} onClick={createAccount}>{loading?"Please wait...":"Create"}</button>
        </div>
        </>
      );
}
 
export default SubAccount;