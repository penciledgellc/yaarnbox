import React, { useState, useEffect } from "react";
import "../../createReport.css";
import "./Page1.css";
import letter from "../../../../../../assets/csv.png";
import { useProjectsContext } from "../../../../../../context/ProjectsContext";
import { getAllProjects } from "../../../../../../services/userService";
import { yaarnBoxMaxToken } from "../../../../../../context/UserContext";
import { toast } from "react-toastify";
import { useRef } from "react";

const CreateReport1 = ({ updateCreateData, updateNextRoute }) => {

    useEffect(() => {
        // updateNextRoute("/client/dashboard/reports/presentation");
    }, []);
    const [listSelect, setListSelect] = useState(null);
    const handleListSelect = (val) => {
        setListSelect(val);
        if(val===2) return updateNextRoute("/client/dashboard/reports/qual-presentation");
        else updateNextRoute("/client/dashboard/reports/presentation");
    }

    const { projects, setProjects } = useProjectsContext();
    const uploadInputRef = useRef(null);
    const [ uploadedFileName, setUploadedFileName ] = useState(null);

    const handleUploadLinkClick = () => {
        if (!uploadInputRef.current) return
        if (uploadedFileName) return

        uploadInputRef.current.click();
    }

    const handleFileUpload = (e) => {
        if (e.target.files.length > 1) return toast.info("You can only upload one file at a time");

        let uploadedFile = e.target.files[0];
        setUploadedFileName(uploadedFile.name);

        let newFormData = new FormData();
        newFormData.append("file", uploadedFile);
        
        updateCreateData("uploadedFileName", uploadedFile.name);
        updateCreateData("uploadedFileData", newFormData);
    }

    const handleProjectSelection = (e) => {
        updateCreateData("projectSelected", JSON.parse(e.target.value))
    }

    useEffect(() => {

        if (projects.length > 1) return;

        const token = localStorage.getItem(yaarnBoxMaxToken);

        if (!token) return;

        getAllProjects(token, "clients").then(res => {
            setProjects(res.data);
        }).catch(err => {
            console.log(err);
            toast.error(err.response.data ? err.response.data : err.message);
        })
        
    }, [])

    return (
        <div className="report_content" style={{paddingBottom: "60px"}}>
            <div className="create_report_title">
                <span className="CRT_span">Report Title</span>
                <input type="text" placeholder="Title" onChange={(e) => updateCreateData("title", e.target.value)} />
            </div>
            <ul className="report_content_lists">
                <li className="report_content_list relative-li" 
                onClick={() => handleListSelect(1)}
                style={{border: `1px solid ${listSelect==1?"blue":"#e2e8f0"}`}}>
                    <div>
                        <svg width="63" height="63" viewBox="0 0 63 63" 
                        fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M31.5 61V31.5M31.5 31.5V2M31.5 31.5H61M31.5 31.5H2" 
                            stroke="#0076F7" strokeWidth="4" strokeLinecap="round" 
                            strokeLinejoin="round"/>
                        </svg>
                        <span>Report for Quantitative Research</span>
                    </div>
                </li>
                <li className="report_content_list" id="relative-li"
                onClick={() => handleListSelect(2)}
                style={{border: `1px solid ${listSelect==2?"blue":"#e2e8f0"}`}}>
                    <div>
                        <svg width="63" height="63" viewBox="0 0 63 63" 
                        fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M31.5 61V31.5M31.5 31.5V2M31.5 31.5H61M31.5 31.5H2" 
                            stroke="#0076F7" strokeWidth="4" strokeLinecap="round" 
                            strokeLinejoin="round"/>
                        </svg>
                        <span>Report for Qualitative Research</span>
                    </div>
                    {/* <div className="download_sample_button">Download sample data</div> */}
                </li>
            </ul>
            {
                listSelect && <>
                    <div className="select__Project__For__Report__Container">
                        Select project
                        <select defaultValue={'default_'} onChange={handleProjectSelection}>
                            <option value={'default_'} disabled>Choose project</option>
                            
                            {
                                listSelect === 1 ?
                                
                                React.Children.toArray(projects.filter(project => project.researchType === "quantitative").map(project => {
                                    return <option value={JSON.stringify(project)}>{project.title}</option>
                                })) :
                                listSelect === 2 ?
                                
                                React.Children.toArray(projects.filter(project => project.researchType === "qualitative").map(project => {
                                    return <option value={JSON.stringify(project)}>{project.title}</option>
                                })) :

                                <></>
                            }
                        </select>
                    </div>
                    { 
                        listSelect === 2 && <div className="optional__Qual__Option__Container">
                            <br />
                            <div className="optional__Qual__Option">
                                <span>or</span>
                                <label onClick={handleUploadLinkClick} style={{ cursor: uploadedFileName ? "default" : "pointer" }}>
                                    <input type={'file'} ref={uploadInputRef} accept={'.txt, .pdf, .xlsx'} onChange={handleFileUpload} />
                                    { uploadedFileName ? uploadedFileName : 'Upload data(.txt, .pdf, .xlsx)' }
                                </label>
                            </div>
                            <div className="download_sample_button">Download sample data</div> 
                        </div>
                    }
                </>
            }
        </div>
    )
}

export default CreateReport1;