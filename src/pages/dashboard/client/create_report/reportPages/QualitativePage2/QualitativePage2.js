import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Select from "react-select";
import React from "react";

import "./style.css";
import { useRef } from "react";

const CreateQualitativeReportPage2 = ({ reportData, updateCreateData, updateNextRoute, title }) => {
    
    const navigate = useNavigate();
    const [ selected, setSelected ] = useState([]);
    const dropdownRef = useRef(null);
    const [showDropdown, setShowDropdown] = useState(false);

    useEffect(() => {
        updateNextRoute("/client/dashboard/reports/create/preview-report");
        updateCreateData("researchType", "qualitative");
    }, [])

    useEffect(() => {
        
        if (!reportData) {
            toast.info("Please select a project or upload a file to continue");
            return navigate("/client/dashboard/reports/")
        }

    }, [reportData])

    const Data = [
        {label: "Word Cloud", value: "Word Cloud"},
        {label: "Heat Map", value: "Heat Map"},
    ]

    const dataSourceType = ["Preview PPTX","Preview PDF","Export as CSV"];

    const customStyles = {
        control: (styles) => ({
            ...styles,
            paddingTop: 8,
            paddingRight: 8,
            paddingLeft: 8,
            paddingBottom: 8,
            borderRadius: 10,
            background: "#F2F2F2",
            
        }),
        option: (provided, state) => ({
            ...provided,
            padding: 10
        })
    }

    const SVG = {
        word_cloud: <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
            viewBox="0 0 32 32" style={{ enableBackground: "new 0 0 32 32" }} xmlSpace="preserve">
        <path id="word--cloud_1_" d="M24,27.36H10c-5.161,0-9.36-4.199-9.36-9.36c0-5.162,4.199-9.36,9.36-9.36
            c0.483,0,0.984,0.042,1.493,0.125C13.092,6.776,15.452,5.64,18,5.64c4.278,0,7.804,3.152,8.298,7.372
            C29.29,13.995,31.36,16.834,31.36,20C31.36,24.059,28.059,27.36,24,27.36z M10,9.359c-4.764,0-8.64,3.876-8.64,8.641
            c0,4.764,3.876,8.64,8.64,8.64h14c3.661,0,6.64-2.979,6.64-6.64c0-2.93-1.964-5.549-4.776-6.37
            c-0.143-0.042-0.245-0.166-0.258-0.314C25.253,9.351,21.983,6.359,18,6.359c-2.395,0-4.608,1.099-6.071,3.016
            c-0.083,0.108-0.219,0.157-0.352,0.136C11.03,9.409,10.514,9.359,10,9.359z M24,22.36H14v-0.72h10V22.36z M12,22.36H8v-0.72h4V22.36
            z M26,19.36H16v-0.72h10V19.36z M14,19.36H6v-0.72h8V19.36z M24,16.36h-4v-0.72h4V16.36z M18,16.36H8v-0.72h10V16.36z"/>
        <rect id="_Transparent_Rectangle" style={{ fill: "none" }} width="32" height="32"/>
        </svg>,
        heat_map: <svg width="2253px" height="2253px" viewBox="0 -1.5 2253 2253" style={{ fillRule: "evenodd", clipRule: "evenodd", strokeLinecap: "round", strokeLinejoin: "round", strokeMiterlimit : "1.5" }} version="1.1" xmlSpace="preserve" xmlns="http://www.w3.org/2000/svg" xmlnsserif="http://www.serif.com/" xmlnsXlink="http://www.w3.org/1999/xlink"><rect height="2250" id="Heatmap" style={{ fill: "none" }} width="2250" x="1.288" y="0"/><rect height="495.833" style={{ fill: "#3050f3", stroke: "#000", strokeWidth: "66.67px" }} width="495.833" x="134.621" y="133.333"/><rect height="495.833" style={{ fill: "#3050f3", stroke: "#000", strokeWidth: "66.67px" }} width="495.833" x="630.454" y="133.333"/><rect height="495.833" style={{ fill: "#308df8", stroke: "#000", strokeWidth: "66.67px" }} width="495.833" x="1126.29" y="133.333"/><rect height="495.833" style={{ fill: "#4dbe4b", stroke: "#000", strokeWidth: "66.67px" }} width="495.833" x="1622.12" y="133.333"/><rect height="495.833" style={{ fill: "#3050f3", stroke: "#000", strokeWidth: "66.67px" }} width="495.833" x="134.621" y="629.167"/><rect height="495.833" style={{ fill: "#308df8", stroke: "#000", strokeWidth: "66.67px" }} width="495.833" x="134.621" y="1125"/><rect height="495.833" style={{ fill: "#308df8", stroke: "#000", strokeWidth: "66.67px" }} width="495.833" x="134.621" y="1620.83"/><rect height="495.833" style={{ fill: "#308df8" ,stroke: "#000", strokeWidth: "66.67px" }} width="495.833" x="630.454" y="629.167"/><rect height="495.833" style={{ fill: "#308df8", stroke:"#000", strokeWidth: "66.67px" }} width="495.833" x="630.454" y="1125"/><rect height="495.833" style={{ fill: "#308df8", stroke: "#000", strokeWidth: "66.67px" }} width="495.833" x="630.454" y="1620.83"/><rect height="495.833" style={{ fill: "#308df8", stroke: "#000", strokeWidth: "66.67px" }} width="495.833" x="1126.29" y="629.167"/><rect height="495.833" style={{ fill:"#308df8", stroke: "#000", strokeWidth: "66.67px"}} width="495.833" x="1126.29" y="1125"/><rect height="495.833" style={{ fill: "#4dbe4b", stroke: "#000", strokeWidth: "66.67px" }} width="495.833" x="1126.29" y="1620.83"/><rect height="495.833" style={{ fill: "#4dbe4b", stroke: "#000", strokeWidth: "66.67px" }} width="495.833" x="1622.12" y="629.167"/><rect height="495.833" style={{ fill: "#4dbe4b", stroke: "#000", strokeWidth: "66.67px" }} width="495.833" x="1622.12" y="1125"/><rect height="495.833" style={{ fill: "#4dbe4b", stroke: "#000", strokeWidth: "66.67px" }} width="495.833" x="1622.12" y="1620.83"/></svg>,
    }

    const CustomOption = ({ value, label }) => (
        <div className="CR2_options">
            {SVG[label.toLowerCase().split(" ").join("_")] || SVG["pie_chart"]}
            <span>{label}</span>
        </div>
    );

    const handleMultiSelect = (values) => {

        const newArray = values.map(val => (
            {
                dataType: val.value,
                imgStr: reportData[val.value.toLocaleLowerCase().split(" ").join("")],
            }
        ));

        console.log(newArray);
        updateCreateData("presentationData", newArray);
        setSelected(newArray);
    }

    const handleCreate = (val) => {
        if(val.includes("PDF")) {
            navigate("/client/dashboard/preview-report", {
                state: {data: selected, type: "PDF"}
            });
        } else if (val.includes("PPTX")) {
            navigate("/client/dashboard/preview-report", {
                state: {data: selected,type: "PPTX"}
            });
        } else {
            // create csv
            return;
        }
    }

    const handleCommentChange = (value, indexToUpdate) => {
        const currentSelectedItems = selected.slice();
        currentSelectedItems[indexToUpdate].title = value;
        setSelected(currentSelectedItems);
    }

    return <>
        <div className="qualitative__Report__Content">
            <h1 className="CR2_h1">{ title ? title : "My Report Presentation" }</h1>

            <div className="CR2">
                <br />
                <div className="CR2_multi">
                    <Select
                        isMulti
                        className="select"
                        styles={customStyles}
                        options={Data}
                        formatOptionLabel={CustomOption}
                        isClearable={true}
                        isSearchable={true}
                        onChange={(val) => handleMultiSelect(val)}
                    />
                </div>
                <div className="CR2_top">
                    <div className="CR2_multi" style={{padding:"0px",background:"none"}}>
                        {/* <Select
                            isMulti
                            className="select"
                            styles={customStyles}
                            options={Data}
                            formatOptionLabel={CustomOption}
                            isClearable={true}
                            isSearchable={true}
                            onChange={(val) => handleMultiSelect(val)}
                        /> */}
                    </div>
                    {/* <div className="CR2_tops">
                        <div className="CR2_dropdown_initial" ref={dropdownRef}
                        onClick={() => setShowDropdown(!showDropdown)}>
                            <svg width="22" height="21" viewBox="0 0 22 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11 13.2333V1.06519M11 13.2333L7 9.17729M11 13.2333L15 9.17729M1 15.2614L1.621 17.7812C1.72915 18.2199 1.97882 18.6094 2.33033 18.8878C2.68184 19.1661 3.11501 19.3173 3.561 19.3174H18.439C18.885 19.3173 19.3182 19.1661 19.6697 18.8878C20.0212 18.6094 20.2708 18.2199 20.379 17.7812L21 15.2614" stroke="#0060FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            <span style={{color: "#0060FF"}}>Export</span>
                        </div>
                        <div className="CR2_dropdown">
                            {showDropdown && dataSourceType.map((val, idx) => (
                                <div key={`dataSourceType-${idx}`}
                                onClick={() => handleCreate(val)}>
                                    <span>{val}</span>
                                </div>
                            ))}
                        </div>
                    </div> */}
                </div>
            </div>
            <div className="report__Content">
                <ul>
                    {
                        React.Children.toArray(selected.map((item, index) => {
                            return <>
                                <li>
                                    <div className="notes__Container">
                                        <span>Notes</span>
                                        <input type={"text"} placeholder="Notes" onChange={(e) => handleCommentChange(e.target.value, index)} />
                                    </div>
                                    <div><img src={"data:image/png;base64," + item.imgStr} alt={item.dataType} /></div>
                                </li>
                            </>
                        }))
                    }
                </ul>
                
            </div>
        </div>
    </>
    
}

export default CreateQualitativeReportPage2;
