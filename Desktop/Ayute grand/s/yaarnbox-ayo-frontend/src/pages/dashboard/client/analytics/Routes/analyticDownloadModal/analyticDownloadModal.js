import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CSV from "../../../../../../assets/CSV.svg";
import { CSVLink } from "react-csv";
import Modal from "react-modal";
import { useRef } from "react";
import * as XLSX from "xlsx"
import { convertFile } from "../../../../../../services/userService";
import { saveAs } from "file-saver";
import { toast } from "react-toastify";
import { LoadingSpinner } from "../../../../../../components/LoadingSpinner/Spinner";
import CSV_IMG from "../../../../../../assets/csv-img.png";
import XLSX_IMG from "../../../../../../assets/excel-img.png";
import SPSS_IMG from "../../../../../../assets/spss-img.png";
Modal.setAppElement("#root");

const AnalyticDownloadModal = ({ data, headersData ,title }) => {

    const navigate = useNavigate();
    const [selectedId, setSelectedId] = useState(null);
    const [fullWidth, setFullWidth] = useState(window.innerWidth <= 450);
    const csvLinkRef = useRef(null);
    const [ convertLoading, setConvertLoading ] = useState(false);
    
    useEffect(() => {
        const handleFullWidth = () => {
            setFullWidth(window.innerWidth <= 450);
        };
        window.addEventListener("resize", handleFullWidth);
        return () => {
            window.addEventListener("resize", handleFullWidth);
        };
    }, []);

    const styles= {
        content: {
            width: fullWidth ? "100%" : "440px",
            height: fullWidth ? "calc(100% - 80px)" : "370px",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            marginTop: fullWidth ? "38px" : "0px",
            borderRadius: fullWidth ? "0px" : "20px",
            backgroundColor: "#FFFFFF",
            boxSizing: "border-box",
            paddingTop: "0px",
            paddingBottom: "10px",
            paddingLeft: "0px",
            paddingRight: "0px",
        },
        overlay: {
            backgroundColor: "rgba(27,27,27,0.75)",
            zIndex: "31"
        }
    }

    const lists = [
        {
            img: CSV_IMG,
            text: "CSV"
        },
        {
            img: XLSX_IMG,
            text: "XLSX"
        },
        {
            img: SPSS_IMG,
            text: "SPSS"
        }
    ]

    const closeModal = () => {
        navigate(-1);
    }

    const handleDownload = async () => {
        if(selectedId === null || !data || data.length < 1 || convertLoading) return;
        else if(selectedId===0 && csvLinkRef.current) {
            csvLinkRef.current.link.click()
            closeModal();
        } else if (selectedId === 1) {
            const workbook = XLSX.utils.book_new();
            const newSheet = XLSX.utils.json_to_sheet(data);
            XLSX.utils.book_append_sheet(workbook, newSheet, "Sheet 1");
            XLSX.writeFile(workbook, title + ".xlsx");
            closeModal();
        } else if (selectedId === 2) {
            setConvertLoading(true);

            try {
                const response = await convertFile("sav", { title: title, data: data }, {
                    headers: {
                        "content-type": "application/json"
                    }
                })
                const responseData = await response.data;
                const reponseType = await response.headers["content-type"];
                
                // creating a new blob and file of the converted file gotten back above
                const responseBlob = new Blob([responseData], { type: reponseType })
                const convertedDataFile = new File([responseBlob], title + '.sav', { type: responseBlob.type });
                
                const url = URL.createObjectURL(convertedDataFile);
                saveAs(url, convertedDataFile.name);
                setConvertLoading(false);
                closeModal();

            } catch (error) {
                console.log(error);
                setConvertLoading(false);
                toast.error("An error occurred while trying to generate your .sav file");
            }
        }
    }

    return (
        <Modal
        isOpen={true}
        style={styles}
        onRequestClose={closeModal}>
            <div className="reportModal analytics">
                <div className="RM_Top">
                    <h1>Download {title}</h1>
                </div>
                <div className="RM_Main">
                    <ul className="RM_lists">
                        {lists.map((val, idx) => (
                            <li onClick={() => setSelectedId(idx)} 
                            className={`RM_list`} key={`RM_list-${idx}`}>
                                <div className="RML_relative">
                                    <div className={`RML_relative_img ${idx===selectedId?"selected":""}`}>
                                        <img src={val.img} alt="" />
                                        <div className="RML_absolute">
                                            <svg width="28" height="28" viewBox="0 0 28 28" 
                                            fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect width="28" height="28" rx="14" fill="#2D9CDB"/>
                                                <path fillRule="evenodd" clipRule="evenodd" 
                                                d="M19.9458 8.62145L11.5925 16.6831L9.37583 14.3148C8.9675 13.9298 8.32583 13.9064 7.85916 14.2331C7.40416 14.5714 7.27583 15.1664 7.55583 15.6448L10.1808 19.9148C10.4375 20.3114 10.8808 20.5564 11.3825 20.5564C11.8608 20.5564 12.3158 20.3114 12.5725 19.9148C12.9925 19.3664 21.0075 9.81145 21.0075 9.81145C22.0575 8.73811 20.7858 7.79311 19.9458 8.60978V8.62145Z" fill="#FEFEFE"/>
                                            </svg>
                                        </div>
                                    </div>
                                    <span>{val.text}</span>
                                </div>
                            </li>
                        ))}             
                    </ul>
                </div>
                <div className="RM_Bottom">
                    <div className="RM_Button" onClick={handleDownload}>
                    { convertLoading ? <LoadingSpinner /> : "Download"}</div>
                </div>
                <CSVLink data={data ? data : []} headers={headersData ? headersData : []} ref={csvLinkRef} filename={title.replaceAll(" ", "_") + ".csv"} />
            </div>
        </Modal>
    )
}

export default AnalyticDownloadModal;