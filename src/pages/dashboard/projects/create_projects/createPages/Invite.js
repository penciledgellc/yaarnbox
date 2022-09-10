import React, { useState, useRef } from "react";
import { useNavigate,useLocation } from "react-router-dom";
import Button from "../../../../../components/Button/Button";
import "../create_project.css";
import * as  xlsx from "xlsx";
import { toast } from "react-toastify";
import { inviteUserToProject } from "../../../../../services/userService";
import { yaarnBoxMaxToken } from "../../../../../context/UserContext";

const CreateInvite = ({ createData }) => {

    const navigate = useNavigate();
    const {state} = useLocation()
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
    const inputRef = useRef();
    const dropdownRef = useRef();
    const urlProviders = [".com",".net",".ng",".ru",".co.uk",".fr",".br",".in"];
    const handleButtonClick = () => {
        const fullData = {
            ...createData,
            ["invites"]: listText
        }
        console.log(fullData);
        //send fullData to backend and navigate to success page
        navigate("/dashboard/projects/create/success");
    }
    const participantsSearch = (val) => {
        if(val == "") return null;
        const searchArr = participants.filter(participant => participant.email.includes(val));
        // console.log(val, searchArr)
        return searchArr.length > 0 ? searchArr : null; 
    }
    // const handleInputChange = (e) => {
    //     const checkParticipants = participantsSearch(e.target.value);
    //     if (checkParticipants) {
    //         setInviteDropdown(checkParticipants);
    //     }
    //     else if (e.target.value.includes("@") && (urlProviders.find(x => e.target.value.includes(x)))) {
    //         // console.log(e.target.value)
    //         const updateLists = [...listText, e.target.value];
    //         setListText(updateLists);
    //         inputRef.current.value = "";
    //     }
    //     //get rid of whatever is in dropdown
    //     else {
    //         setInviteDropdown([]);
    //     }
    // }

    const [users,setUser] = useState([])
    const [loading,setLoading] = useState(false)

    const handleInputChange = (e) =>{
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
                setUser(json)
            };
            reader.readAsArrayBuffer(e.target.files[0]);
        }
    }

    function handleInvite(){
        setLoading(true)
if(users.length==0){
    setLoading(false)
     return toast.info('Upload a file!')
    }
        if(!state.projectId){ 
            setLoading(false)
            return toast.error('Project not found!')}
        else {
            const token = localStorage.getItem(yaarnBoxMaxToken)
            if(token){
            inviteUserToProject(null,users,state.projectId,token).then(res=>{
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
        const updateLists = listText.filter(x => x !== val);
        setListText(updateLists);
    }
    const handleBlur = (e) => {
        // if(dropdownRef.current) {
        //     if(!dropdownRef.current.contains(e.target)) setFocused(false);
        // } else {
        //     setFocused(false);
        // }
        setFocused(false);
    }
    const selectInviteDropdowns = (val) => {
        if(listText.includes(val)) return;
        const updateLists = [...listText, val];
        setListText(updateLists);
        // inputRef.current.value = "";
    };

    return (
        <div className="report_content">
            <span className="report_big_txt">Create a data source</span>
            <span className="report_small_txt">
               Upload a csv file containing the emails of the participants you want on this project. 
               preview a valid csv file <a href="email.xlsx" download="Email Sample.xlsx">Preview</a>
            </span>
            <div className="report_invite">
                <div className="report_invite_input"
                style={{border: `1px solid ${!focused?"#8E8E8E":"blue"}`}}>
                    {listText.map((val, idx) => (
                        <div className="picked" key={idx}>
                            <div className="picked_div">
                                <span>{val}</span>
                                <div className="picked_x" 
                                onClick={() => filterList(val)}>
                                    x
                                </div>
                            </div>
                        </div>
                    ))}

                    <input
                    disabled={loading}
                    type="file"
                    ref={inputRef}
                    placeholder={listText.length==0?"Enter email address of participants":"Enter more email addresses"}
                    onChange={handleInputChange} 
                    onFocus={() => setFocused(true)}
                    onBlur={(e) => handleBlur(e)}
                    />
                    {/* <span style={{textAlign:"center"}}>
                    <i class="fa fa-cloud-upload" aria-hidden="true"></i>
                    <br/>
                    Upload a csv file
                    </span> */}

                </div>
                <div className="report_invite_button">
                    <Button text={loading?"Please wait...":"Invite Now"} handleButtonClick={handleInvite} disabled={loading}/>
                </div>
            </div>
            {(inviteDropdown.length > 0) &&
                <div className="report_invite_dropdown" ref={dropdownRef}>
                    <div className="invite_dropdowns">
                        {inviteDropdown.map((val, idx) => (
                            <div className="invite_dropdown" key={idx}>
                                <div className="invite_dropdown_img">
                                    {val.firstName[0]+val.lastName[0]}
                                </div>
                                <div className="invite_dropdown_txt">
                                    <span>{val.email}</span>
                                    <span onClick={() => selectInviteDropdowns(val.email)}>+</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            }
        </div>
    )
}

export default CreateInvite;