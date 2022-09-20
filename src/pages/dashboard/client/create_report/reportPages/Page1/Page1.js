import React, { useState, useEffect } from "react";
import "../../createReport.css";
import "./Page1.css";
import letter from "../../../../../../assets/csv.png";

const CreateReport1 = ({ updateCreateData, updateNextRoute }) => {

    useEffect(() => {
        updateNextRoute("/client/dashboard/reports/presentation");
    }, []);
    const [listSelect, setListSelect] = useState(null);
    const handleListSelect = (val) => {
        setListSelect(val);
        if(val===2) return;
        else updateNextRoute("/client/dashboard/reports/presentation");
    }

    return (
        <div className="report_content" style={{paddingBottom: "60px"}}>
            <div className="create_report_title">
                <span className="CRT_span">Report Title</span>
                <input type="text" placeholder="Title" />
            </div>
            <ul className="report_content_lists">
                <li className="report_content_list" 
                onClick={() => handleListSelect(1)}
                style={{border: `1px solid ${listSelect==1?"blue":"#e2e8f0"}`}}>
                    <div>
                        <svg width="63" height="63" viewBox="0 0 63 63" 
                        fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M31.5 61V31.5M31.5 31.5V2M31.5 31.5H61M31.5 31.5H2" 
                            stroke="#0076F7" strokeWidth="4" strokeLinecap="round" 
                            strokeLinejoin="round"/>
                        </svg>
                        <span>Select a project</span>
                    </div>
                </li>
                <li className="report_content_list" id="relative-li"
                onClick={() => handleListSelect(2)}
                style={{border: `1px solid ${listSelect==2?"blue":"#e2e8f0"}`}}>
                    <div>
                        <img src={letter} />
                        <span>Import Data</span>
                    </div>
                    <div className="download_sample_button">Download sample data</div>
                </li>
            </ul>
        </div>
    )
}

export default CreateReport1;