import React, { useState, useRef, useEffect, useContext } from "react";
import { useNavigate,useLocation } from "react-router-dom";
import Button from "../../../../../../components/Button/Button";
import "../create_project.css";
import * as  xlsx from "xlsx";
import { toast } from "react-toastify";
import { getParticipantsUsers, inviteUserToProject } from "../../../../../../services/userService";
import { UserContext, yaarnBoxMaxToken } from "../../../../../../context/UserContext";

const CreateInvite = ({ createData }) => {

    const navigate = useNavigate();
    const {state} = useLocation()
    const [users,setUsers] = useState([])
    const [filteredUsers,setFilteredUsers] =useState([])
    const [selectedUsers,setSelectedUsers]=useState([])
const {userTokenDetails}  = useContext(UserContext)

    useEffect(()=>{
    if(userTokenDetails?.token){
        getParticipantsUsers(userTokenDetails?.token).then(res=>{
           console.log(res)
           setUsers(res.data) 
        }).catch(err=>{
            console.log(err)
        })
    }
    },[])
    const participants = [
        {
            email: "ayoola12@gmail.com",
            firstName: "Ayo",
            lastName: "Ola"
        },
        {
            email: "adeola12@gmail.com",
            firstName: "Ade",
            lastName: "Ola"
        },
        {
            email: "afoola12@gmail.com",
            firstName: "Afo",
            lastName: "Ola"
        },
    ]
    const [listText, setListText] = useState([]);
    const [focused, setFocused] = useState(false);
    const [inviteDropdown, setInviteDropdown] = useState([]);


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

    const inputRef = useRef();
    const dropdownRef = useRef();
    const urlProviders = [".com",".net",".ng",".ru",".co.uk",".fr",".br",".in",".org"];
    const handleButtonClick = () => {
        const fullData = {
            ...createData,
            ["invites"]: listText
        }
        console.log(fullData);
        //send fullData to backend and navigate to success page
        navigate("/client/dashboard/projects/create/success");
    }
    const participantsSearch = (val) => {
        if(val == "") return null;
        const searchArr = participants.filter(participant => participant.email.includes(val));
        // console.log(val, searchArr)
        return searchArr.length > 0 ? searchArr : null; 
    }

    const handleInputChange_1 = ({target:{value}}) => {
        const email = String(value).toString()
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

   
    const [loading,setLoading] = useState(false)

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
        if(!createData.project_id){ 
            setLoading(false)
            return toast.error('Project not found!')}
        else {
            const token = localStorage.getItem(yaarnBoxMaxToken)
            if(token){
            inviteUserToProject(null,selectedUsers,createData.project_id,token).then(res=>{
                console.log(res.data)
                toast.success(res.data)
                handleButtonClick()
                setLoading(false) 
            }).catch(err=>{
                toast.error(err.response.data)
                setLoading(false)
            })
        }
        setLoading(false)
        }
    }

    const filterList = (val) => {
        console.log(val)
        console.log(selectedUsers)
        //orignainally filtering through listsText array
        const updateLists = selectedUsers.filter(x => x.email !== val.email);
        console.log(updateLists)
        setSelectedUsers(updateLists);
    }
    const handleBlur = (e) => {
        // if(dropdownRef.current) {
        //     if(!dropdownRef.current.contains(e.target)) setFocused(false);
        // } else {
        //     setFocused(false);
        // }
        setFocused(false);
    }
    const selectInviteDropdowns = (value) => {
        console.log(value)
        const findUser = selectedUsers.find(user=>user.email===value.email)
        if(!findUser){
       setSelectedUsers([...selectedUsers,value])}
    };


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

const ageBracket = ["36 and Above","25-30","31-35","19-24","Below 18"]
const gender = ["Male","Female"]
const industry = ["Industrial and Consumer Goods",
 "Technology, Media, and Telecommunication",
  "Healthcare & Pharmaceuticals", "Power & Utilities", 
"Financial Services", "Agriculture", "Oil & Gas"]
const [filter,setFilter] =useState("")

    function handleAgeChange({target:{value}}){
        setFilteredUsers([])
        if(!ageBracket.includes(value)) return toast.info("Invalid age range!")
        const displayUser =users.filter(user=>user.ageGroup===value)
       if(displayUser.length>0){
           setFilteredUsers(displayUser)
       }else{
    return toast.info("No user found!")
       }
    }

    function handleGenderChange({target:{value}}){
        setFilteredUsers([])
        if(!gender.includes(value)) return toast.info("Invalid gender!")
const displayUser= users.filter(user=>user.gender===value)
if(displayUser.length>0){
    setFilteredUsers(displayUser)
}else{
return toast.info("No user found!")
}
    }

    function handleindustryChange({target:{value}}){
        setFilteredUsers([])
        if(!industry.includes(value)) return toast.info("Invalid industry!") 
        const displayUser =users.filter(user=>user.industry===value)
        if(displayUser.length>0){
            setFilteredUsers(displayUser)
        }else{
     return toast.info("No user found!")
        }
    }
    

    return (
        <div className="report_content">
            <span className="report_big_txt">Invite participants to your project.</span>
            <br/>
            <select onChange={handleSelectChange_1} className="fliter-participant-invite">
                <option value="email">By email</option>
                <option value="categories">By Categories</option>
                <option value="csv">Upload csv</option>
            </select>

            {inviteMethod.email&&
                <div className="report_invite">
                <div className="report_invite_input"
                style={{border: `1px solid ${!focused?"#8E8E8E":"blue"}`}}>

                    {selectedUsers.map((val, idx) => (
                        <div className="picked" key={idx}>
                            <div className="picked_div">
                                <span>{val.email}</span>
                                <div className="picked_x" 
                                onClick={() => filterList(val)}>
                                    x
                                </div>
                            </div>
                        </div>
                    ))}

                <input
                    disabled={loading}
                    type="email"
                    multiple
                    ref={inputRef}
                    placeholder={listText.length==0?"Enter email address of participants":"Enter more email addresses"}
                    onChange={handleInputChange_1} 
                    onFocus={() => setFocused(true)}
                    onBlur={(e) => handleBlur(e)}
                    />
                    
                    </div>
                    <div className="report_invite_button">
                    <Button text={loading?"Please wait...":"Invite Now"} handleButtonClick={handleInvite} disabled={loading}/>
                </div>
                    </div>
                }

          {inviteMethod.categories&&<select onChange={handleCategoryChange} className="fliter-participant-invite">
          <option>Select Category</option>
                <option value="age">Age</option>
                <option value="gender">Gender</option>
                <option value="industry">industry</option>
            </select>}

            {category.age && <select className="fliter-participant-invite" onChange={handleAgeChange}>
            <option>Select Age Bracket</option>
                <option value="36 and Above">36 and Above</option>
                <option value="25-30">25-30</option>
                <option value="31-35">31-35</option>
                <option value="19-24">19-24</option>
                <option value="Below 18">Below 18</option>
            </select>}

            {category.gender && <select className="fliter-participant-invite" onChange={handleGenderChange}>
            <option>Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            </select>}

            {category.industry && <select className="fliter-participant-invite" onChange={handleindustryChange}>
                <option>Select industry</option>
                <option value={"Industrial and Consumer Goods"}>Industrial and Consumer Goods</option>
                <option value={"Technology, Media, and Telecommunication"}>Technology, Media, and Telecommunication</option>
                <option value={"Healthcare & Pharmaceuticals"}>Healthcare &#38; Pharmaceuticals</option>
                <option value={"Power & Utilities"}>Power &#38; Utilities</option>
                <option value={"Financial Services"}>Financial Services</option>
                <option value={"Agriculture"}>Agriculture</option>
                <option value={"Oil & Gas"}>Oil &#38; Gas</option>
            </select>}

   {inviteMethod.csv&&<>
            <span className="report_small_txt">
               Upload a csv file containing the emails of the participants you want on this project. 
               preview a valid csv file <a href="https://yaarnbox.s3.amazonaws.com/email.xlsx" download="Email Sample.xlsx">Preview</a>
            </span>
            <div className="report_invite">
                 <div className="report_invite_input"
                style={{border: `1px solid ${!focused?"#8E8E8E":"blue"}`}}> 
                    {/* {thirdUsers.map((val, idx) => (
                        <div className="picked" key={idx}>
                            <div className="picked_div">
                                <span>{val.email}</span>
                                <div className="picked_x" 
                                onClick={() => filterList(val)}>
                                    x
                                </div>
                            </div>
                        </div>
                    ))} */}

                    <input
                    disabled={loading}
                    type="file"
                    ref={inputRef}
                    placeholder={listText.length==0?"Enter email address of participants":"Enter more email addresses"}
                    onChange={handleInputChange_2} 
                    onFocus={() => setFocused(true)}
                    onBlur={(e) => handleBlur(e)}
                    />

                </div>
                <div className="report_invite_button">
                    <Button text={loading?"Please wait...":"Invite Now"} handleButtonClick={handleInvite} disabled={loading}/>
                </div>
            </div>
</>}

{(filteredUsers.length > 0) ?
<>
<div className="report_invite">
                <div className="report_invite_input"
                style={{border: `1px solid ${!focused?"#8E8E8E":"blue"}`}}>
{selectedUsers.length===0&&<span>Select users</span>}   
                    {selectedUsers.map((val, idx) => (
                        <div className="picked" key={idx}>
                            <div className="picked_div">
                                <span>{val.email}</span>
                                <div className="picked_x" 
                                onClick={() => filterList(val)}>
                                    x
                                </div>
                            </div>
                        </div>
                    ))}

                   
     
                <div className="report_invite_dropdown" ref={dropdownRef}>
                    <div className="invite_dropdowns">
                    {filteredUsers.length===0&&<span>No user found</span>}  
                        {filteredUsers.map((val, idx) => (
                            <div className="invite_dropdown" key={idx}>
                                <div className="invite_dropdown_img">
                                    {val?.user?.name[0]+val?.user?.name[1]}
                                </div>
                                <div className="invite_dropdown_txt" onClick={() => selectInviteDropdowns({email:val.user.email,name:val.user.name})}>
                                    <span>{val?.user?.email}</span>
                                    <span>+</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="report_invite_button">
                    <Button text={loading?"Please wait...":"Invite Now"} handleButtonClick={handleInvite} disabled={loading}/>
                </div>
            </div>
            </>:null
            }


        </div>
    )
}

export default CreateInvite;