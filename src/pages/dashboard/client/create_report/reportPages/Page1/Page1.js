import React, { useState, useEffect } from "react";
import "../../createReport.css";
import "./Page1.css";
import letter from "../../../../../../assets/csv.png";
import { useProjectsContext } from "../../../../../../context/ProjectsContext";
import { getAllProjects } from "../../../../../../services/userService";
import { yaarnBoxMaxToken } from "../../../../../../context/UserContext";
import { toast } from "react-toastify";
import { useRef } from "react";
import useClickOutside from "../../../../../../hooks/useClickOutside";
import { AiFillFilePdf, AiFillFileText, AiOutlineClose } from "react-icons/ai";
import { SiMicrosoftexcel } from "react-icons/si";
import { useSearchParams } from "react-router-dom";

const CreateReport1 = ({ createData, setCreateData, updateCreateData, updateNextRoute }) => {

    useEffect(() => {
        updateNextRoute("/client/dashboard/reports/create/");
    }, []);
    const [listSelect, setListSelect] = useState(null);
    const handleListSelect = (val) => {
        setListSelect(val);
        if(val===2) return updateNextRoute("/client/dashboard/reports/create/qual-presentation");
        else updateNextRoute("/client/dashboard/reports/create/presentation");
    }

    const { projects, setProjects } = useProjectsContext();
    const uploadInputRef = useRef(null);
    const [ uploadedFileName, setUploadedFileName ] = useState(null);
    const selectRef = useRef(null);
    const downloadPreviewOptionsRef = useRef(null);
    const [ showDownloadPreviewOptions, setShowDownloadPreviewOptions ] = useState(false);
    const [ params, setParams ] = useSearchParams();

    useClickOutside(downloadPreviewOptionsRef, () => setShowDownloadPreviewOptions(false))

    const handleUploadLinkClick = () => {
        if (!uploadInputRef.current) return
        if (uploadedFileName) return

        uploadInputRef.current.click();
    }

    const handleFileUpload = (e, saveFileObj) => {
        if (e.target.files.length > 1) return toast.info("You can only upload one file at a time");

        let uploadedFile = e.target.files[0];
        setUploadedFileName(uploadedFile.name);

        let newFormData = new FormData();

        if (saveFileObj) {
            setCreateData(prevData => { return {...prevData, "uploadedFileData": uploadedFile }});
            if (!selectRef.current) return

            setCreateData(prevData => { return {...prevData, "projectSelected": null }});
            selectRef.current.selectedIndex = 0;
            return
        }

        newFormData.append("file", uploadedFile);
        
        setCreateData(prevData => { return {...prevData, "uploadedFileName": uploadedFile.name }});
        setCreateData(prevData => { return {...prevData, "uploadedFileData": newFormData }});

        if (!selectRef.current) return

        setCreateData(prevData => { return {...prevData, "projectSelected": null }});
        selectRef.current.selectedIndex = 0;
    }

    const handleProjectSelection = (e) => {
        if (e.target.value === "default_") return

        setCreateData(prevData => { return {...prevData, "projectSelected": JSON.parse(e.target.value) }});
        setUploadedFileName(null);
        setCreateData(prevData => { return {...prevData, "uploadedFileData": null }});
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

    useEffect(() => {

        const passedProjectId = params.get("selectedProject");
        const passedProjectType = params.get("projectType");

        if (!passedProjectId || !passedProjectType) return;
        
        const foundProject = projects.find(project => project._id === passedProjectId);

        if (!foundProject) return

        if (selectRef.current) selectRef.current.value = JSON.stringify(foundProject);

        setCreateData(prevData => { return {...prevData, "projectSelected": foundProject }});
        setUploadedFileName(null);
        setCreateData(prevData => { return {...prevData, "uploadedFileData": null }});

        if (passedProjectType === "quantitative") {
            setListSelect(1);
            return updateNextRoute("/client/dashboard/reports/create/presentation");
        }
        
        if (passedProjectType === "qualitative") {
            setListSelect(2);
            return updateNextRoute("/client/dashboard/reports/create/qual-presentation");
        }

    }, [params])

    return (
        <div className="report_content" style={{paddingBottom: "60px"}}>
            <div className="create_report_title">
                <span className="CRT_span">Report Title</span>
                <input type="text" placeholder="Title" onChange={(e) => updateCreateData("title", e.target.value)} value={createData.title ? createData.title : ""} />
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
                        <select defaultValue={'default_'} onChange={handleProjectSelection} ref={selectRef}>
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
                        listSelect === 1 && <div className="optional__Qual__Option__Container">
                            <br />
                            <div className="optional__Qual__Option">
                                <span>or</span>
                                <label onClick={handleUploadLinkClick} style={{ cursor: uploadedFileName ? "default" : "pointer" }}>
                                    <input type={'file'} ref={uploadInputRef} accept={'.xlsx, .sav, .csv'} onChange={(e) => handleFileUpload(e, true)} />
                                    { uploadedFileName ? uploadedFileName : 'Upload data(.xlsx, .sav, .csv)' }
                                </label>
                            </div>
                        </div>
                    }
                    { 
                        listSelect === 2 && <div className="optional__Qual__Option__Container">
                            <br />
                            <div className="optional__Qual__Option">
                                <span>or</span>
                                <label onClick={handleUploadLinkClick} style={{ cursor: uploadedFileName ? "default" : "pointer" }}>
                                    <input type={'file'} ref={uploadInputRef} accept={'.txt, .pdf, .xlsx, .sav, .csv'} onChange={handleFileUpload} />
                                    { uploadedFileName ? uploadedFileName : 'Upload data(.txt, .pdf, .xlsx, .sav, .csv)' }
                                </label>
                            </div>
                            <div className="optional__Qual__Option">
                                <span style={{ whiteSpace: "nowrap", display: "block", marginRight: "8%" }}>Words to ignore: </span>
                                <input onChange={(e) =>  setCreateData(prevData => { return {...prevData, "ignoredWords": e.target.value.split(",") }})} placeholder="Words to ignore from analysis(separated by commas)" style={{ width: "100%"}}/>
                            </div>
                            <div className="download_sample_button" onClick={() => setShowDownloadPreviewOptions(true)}>Download sample data</div> 
                        </div>
                    }
                    { 
                    
                        showDownloadPreviewOptions && <div className="scratch___Options__Overlay">
                            <div className="scratch__Options__Container" ref={downloadPreviewOptionsRef}>
                                <AiOutlineClose className="close__Icon" onClick={() => setShowDownloadPreviewOptions(false)} />
                                <span className="report_big_txt">Download Sample File</span>
                                <span className="report_small_txt" style={{ whiteSpace: "nowrap"}}>What file type would you like to download?</span>
                            
                                <ul>
                                    <a onClick={() => setShowDownloadPreviewOptions(false)} href={process.env.PUBLIC_URL + "/sample-data.txt"} download>
                                        <li>
                                            <AiFillFileText />
                                            <span>Text file</span>
                                        </li>
                                    </a>
                                    <a onClick={() => setShowDownloadPreviewOptions(false)} href={process.env.PUBLIC_URL + "/sample-data.pdf"} download>
                                        <li>
                                            <AiFillFilePdf />
                                            <span>PDF file</span>
                                        </li>
                                    </a>
                                    <a onClick={() => setShowDownloadPreviewOptions(false)} href={process.env.PUBLIC_URL + "/sample-data.xlsx"} download>
                                        <li>
                                            <SiMicrosoftexcel />
                                            <span>Excel file</span>
                                        </li>
                                    </a>
                                    <a onClick={() => setShowDownloadPreviewOptions(false)} href={process.env.PUBLIC_URL + "/sample-data.csv"} download>
                                        <li>
                                            <SiMicrosoftexcel />
                                            <span>CSV file</span>
                                        </li>
                                    </a>
                                </ul>
                            </div>
                        </div> 
                    }
                </>
            }
        </div>
    )
}

export default CreateReport1;