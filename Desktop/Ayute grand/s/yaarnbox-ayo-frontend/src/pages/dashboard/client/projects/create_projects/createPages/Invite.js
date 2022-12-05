import React, { useState, useRef, useEffect, useContext } from "react";
import { useNavigate,useLocation, useSearchParams } from "react-router-dom";
import Button from "../../../../../../components/Button/Button";
import "../create_project.css";
import * as  xlsx from "xlsx";
import { toast } from "react-toastify";
import { getParticipantsUsers, inviteUsersByText, inviteUserToProject } from "../../../../../../services/userService";
import { UserContext, yaarnBoxMaxToken } from "../../../../../../context/UserContext";

const CreateInvite = ({ createData, setCreateData }) => {

    const navigate = useNavigate();
    const {state} = useLocation()
    const [users,setUsers] = useState([])
    const [filteredUsers,setFilteredUsers] =useState([])
    const [selectedUsers,setSelectedUsers]=useState([])
const {userTokenDetails}  = useContext(UserContext)
    const [ newQuanItemLink, setNewQuanItemLink ] = useState("");
    const [ newQuanItemLinkClicked, setNewQuanItemLinkClicked ] = useState(false);
    const [ usersNumbers, setUsersNumbers ] = useState([]);
    const [ params, setParams ] = useSearchParams();
    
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

    useEffect(() => {

        if (!createData.projectType || !createData.newQuanItemId || !createData.project_id) return

        if (createData.projectType === "surveys") setNewQuanItemLink(window.location.origin + "/external/" + createData.project_id + "/survey/" + createData.newQuanItemId);
        if (createData.projectType === "questionnaires") setNewQuanItemLink(window.location.origin + "/external/" + createData.project_id + "/questionnaire/" + createData.newQuanItemId);
        if (createData.projectType === "polls") setNewQuanItemLink(window.location.origin + "/external/" + createData.project_id + "/poll/" + createData.newQuanItemId);
        if (createData.projectType === "trivias") setNewQuanItemLink(window.location.origin + "/external/" + createData.project_id + "/trivia/" + createData.newQuanItemId);

    }, [createData])

    useEffect(() => {
        const projectId = params.get("projectId");
        const projectType = params.get("projectType");
        const researchType = params.get("researchType");
        const quanItemId = params.get("quanItemId");

        if (!projectId || !projectType || !researchType || !quanItemId) return

        setCreateData(prevData => { return {...prevData, project_id: projectId, projectType: projectType, newQuanItemId: quanItemId, researchType: researchType }});

    }, [params])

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
        csv:false,
        link: false,
        text: false,
    });

    const [category,setCategory] = useState({
        age:false,
        gender:false,
        industry:false,
        link: false,
        text: false,
    })

    const inputRef = useRef();
    const dropdownRef = useRef();
    const urlProviders = [".com",".net",".ng",".ru",".co.uk",".fr",".br",".in",".org"];
    const numbersRef = useRef();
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

    const handleNumbersInputChange = (e) => {
        const numberInput = Number(e.target.value);
        if ( String(numberInput).length !== 10 ) return
        const newNumber = "+234" + String(numberInput);
        setUsersNumbers(prevNumbers => { return [...prevNumbers, newNumber] })
        console.log(newNumber)
        numbersRef.current.value = "";
        console.log(numberInput)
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
        if (inviteMethod.link) {
            if (newQuanItemLink === "") return
            return handleButtonClick();
        }
        if (inviteMethod.text) {
            
            if (usersNumbers.length === 0) return toast.info("You have not entered any numbers yet.");
            const token = localStorage.getItem(yaarnBoxMaxToken)
            if (!token) return
            if (!createData.project_id) return

            setLoading(true);

            const dataToPost = {
                numbers: usersNumbers,
                projectId: createData.project_id,
            }

            inviteUsersByText(token, dataToPost).then(res => {
                toast.success(res.data)
                setLoading(false) 
                handleButtonClick();
            }).catch(err => {
                setLoading(false);
                toast.error(err.response ? err.response.data : err.message)
            })

            return
        }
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
            console.log('selected users', selectedUsers);
            const token = localStorage.getItem(yaarnBoxMaxToken)
            if(token){
                if (createData.projectType === "surveys" || createData.projectType === "questionnaires" || createData.projectType === "polls" || createData.projectType === "trivias") {
                    inviteUserToProject(null,selectedUsers,createData.project_id,token,createData.newQuanItemId,createData.projectType).then(res=>{
                        console.log(res.data)
                        toast.success(res.data)
                        handleButtonClick()
                        setLoading(false) 
                    }).catch(err=>{
                        toast.error(err.response.data)
                        setLoading(false)
                    })
                    return
                }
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
    const filterList1 = (val) => {
        const updatedNumbersList = usersNumbers.filter(number => number !== val);
        setUsersNumbers(updatedNumbersList);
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
            if(category.age) setCategory({age:false,gender:false,industry:false,link:false,text:false})
            if(category.gender) setCategory({age:false,gender:false,industry:false,link:false,text:false})
            if(category.industry) setCategory({age:false,gender:false,industry:false,link:false,text:false})
            if(category.link) setCategory({age:false,gender:false,industry:false,link:false,text:false})
            if(category.text) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        setInviteMethod({email:true,csv:false,categories:false,link:false,text:false})
       break;
       case "categories":
        if(category.age) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.gender) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.industry) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.link) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.text) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        setInviteMethod({email:false,csv:false,categories:true,link:false,text:false})
        break;
    case "csv":
        if(category.age) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.gender) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.industry) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.link) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.text) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        setInviteMethod({email:false,csv:true,categories:false,link:false,text:false})
        break;
    case "link":
        if(category.age) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.gender) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.industry) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.link) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.text) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        setInviteMethod({email:false,csv:false,categories:false,link:true,text:false})
        break;
    case "text":
        if(category.age) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.gender) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.industry) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.link) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.text) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        setInviteMethod({email:false,csv:false,categories:false,link:false,text:true})
        break
    default:
        return null;
    }
    }

    function handleCategoryChange({target:{value}}){
        setSelectedUsers([])
        setFilteredUsers([])
switch (value) {
    case "age":
        if(category.gender) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.industry) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.link) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.text) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        setCategory({age:true,gender:false,industry:false,link:false,text:false})
        break;
    case "gender":
        if(category.age) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.industry) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.link) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.text) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        setCategory({age:false,gender:true,industry:false,link:false,text:false})
        break;
    case "industry":
        if(category.age) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.gender) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.link) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.text) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        setCategory({age:false,gender:false,industry:true,link:false,text:false})
        break;
    case "link":
        if(category.age) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.gender) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.industry) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.text) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        setCategory({age:false,gender:false,industry:false,link:true,text:false})    
        break;
    case "text":
        if(category.age) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.gender) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.industry) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        if(category.text) setCategory({age:false,gender:false,industry:false,link:false,text:false})
        setCategory({age:false,gender:false,industry:false,link:false,text:true})    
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

    const handleLinkClick = () => {
        if (newQuanItemLink === "") return toast.info("No link to copy")

        navigator.clipboard.writeText(newQuanItemLink);
        toast.success("Successfully copied link!");
        setNewQuanItemLinkClicked(true);
    }
    

    return (
        <div className="report_content">
            <span className="report_big_txt">Invite participants to your
                {
                    createData.projectType === "surveys" ? " survey" : 
                    createData.projectType === "questionnaires" ? " questionnare" : 
                    createData.projectType === "polls" ? " poll" : 
                    createData.projectType === "trivias" ? "trivia" : 
                    " project"
                }.
            </span>
            <br/>
            <select defaultValue={"default_"} onChange={handleSelectChange_1} className="fliter-participant-invite" style={{ marginTop: "10px" }}>
                <option value={"default_"} disabled>Choose invitation type</option>
                <option value="email">By email</option>
                <option value="categories">By Categories</option>
                <option value={"text"}>By SMS</option>
                <option value="csv">Upload csv</option>
                {createData && createData.researchType !== "qualitative" && <option value={"link"}>Get link</option>}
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
{
    inviteMethod.link && <>
    <div className="link__To__New__Quan__Item__Container" onClick={() => handleLinkClick()} style={{ backgroundColor: newQuanItemLinkClicked && "#DDE9F6", borderColor: newQuanItemLinkClicked && "#0076F7", color: newQuanItemLinkClicked && "#0076F7" }}>
        <span>{newQuanItemLink}</span>
        <svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
            viewBox="0 0 488.3 488.3" style={{ fill: newQuanItemLinkClicked && "#0076F7" }} xmlSpace="preserve">
            <g><g>
                <path d="M314.25,85.4h-227c-21.3,0-38.6,17.3-38.6,38.6v325.7c0,21.3,17.3,38.6,38.6,38.6h227c21.3,0,38.6-17.3,38.6-38.6V124
                    C352.75,102.7,335.45,85.4,314.25,85.4z M325.75,449.6c0,6.4-5.2,11.6-11.6,11.6h-227c-6.4,0-11.6-5.2-11.6-11.6V124
                    c0-6.4,5.2-11.6,11.6-11.6h227c6.4,0,11.6,5.2,11.6,11.6V449.6z"/>
                <path d="M401.05,0h-227c-21.3,0-38.6,17.3-38.6,38.6c0,7.5,6,13.5,13.5,13.5s13.5-6,13.5-13.5c0-6.4,5.2-11.6,11.6-11.6h227
                    c6.4,0,11.6,5.2,11.6,11.6v325.7c0,6.4-5.2,11.6-11.6,11.6c-7.5,0-13.5,6-13.5,13.5s6,13.5,13.5,13.5c21.3,0,38.6-17.3,38.6-38.6
                    V38.6C439.65,17.3,422.35,0,401.05,0z"/>
            </g></g>
            <g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g>
        </svg>
    </div>
    <div className="report_invite_button">
        <Button text={"Next"} handleButtonClick={handleInvite}/>
    </div>
    </>
}
{
    inviteMethod.text && <div className="report_invite">
        <div className="report_invite_input" style={{border: `1px solid ${!focused?"#8E8E8E":"blue"}`}}>
            {
                React.Children.toArray(usersNumbers.map((val) => {
                    return <div className="picked">
                        <div className="picked_div">
                            <span>{val}</span>
                            <div className="picked_x" 
                            onClick={() => filterList1(val)}>
                                x
                            </div>
                        </div>
                    </div>
                }))
            }

            <input
                disabled={loading}
                type="number"
                multiple
                ref={numbersRef}
                placeholder={"Enter numbers of people you would like to send a text to"}
                onChange={handleNumbersInputChange} 
                onFocus={() => setFocused(true)}
                onBlur={(e) => handleBlur(e)}
            />
            
        </div>
        <div className="report_invite_button">
            <Button text={loading?"Please wait...":"Invite Now"} handleButtonClick={handleInvite} disabled={loading}/>
        </div>
    </div>
}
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