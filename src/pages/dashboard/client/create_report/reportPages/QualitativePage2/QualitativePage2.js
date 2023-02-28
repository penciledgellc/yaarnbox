import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Select from "react-select";
import React from "react";

import "./style.css";
import { useRef } from "react";
import PieChart from "../../../../../../components/PieChart";

const CreateQualitativeReportPage2 = ({ reportData, updateCreateData, updateNextRoute, title }) => {
    
    const navigate = useNavigate();
    const [ selected, setSelected ] = useState([]);
    const dropdownRef = useRef(null);
    const [showDropdown, setShowDropdown] = useState(false);
    const [ showWordCloudShapesDropdown, setShowWordcloudShapesDropdown ] = useState(false);
    const [ wordcloudShapes, setWordCloudShapes ] = useState([]);

    useEffect(() => {
        updateNextRoute("/client/dashboard/reports/create/preview-report");
        updateCreateData("researchType", "qualitative");
    }, [])

    useEffect(() => {
        
        if (!reportData) {
            toast.info("Please select a project or upload a file to continue");
            return navigate("/client/dashboard/reports/")
        }
        setWordCloudShapes(reportData.wordcloud.map(item => { 
            return { label: item.shape.slice(0, 1).toLocaleUpperCase() + item.shape.slice(1).toLocaleLowerCase(), value: item.shape }
        }));

    }, [reportData])

    const Data = [
        {label: "Word Cloud", value: "Word Cloud"},
        {label: "Heat Map", value: "Heat Map"},
        {label: "Text Analysis And Mining", value: "Text Analysis Data"},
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
        text_analysis_and_mining: <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
            viewBox="0 0 485 485" xmlSpace="preserve">
            <g>
                <path d="M413.974,71.026C368.171,25.225,307.274,0,242.5,0S116.829,25.225,71.026,71.026C25.225,116.829,0,177.726,0,242.5
                    s25.225,125.671,71.026,171.474C116.829,459.775,177.726,485,242.5,485s125.671-25.225,171.474-71.026
                    C459.775,368.171,485,307.274,485,242.5S459.775,116.829,413.974,71.026z M242.5,455C125.327,455,30,359.673,30,242.5
                    S125.327,30,242.5,30S455,125.327,455,242.5S359.673,455,242.5,455z"/>
                <path d="M318.514,231.486c19.299,0,35-15.701,35-35s-15.701-35-35-35s-35,15.701-35,35S299.215,231.486,318.514,231.486z"/>
                <path d="M166.486,231.486c19.299,0,35-15.701,35-35s-15.701-35-35-35s-35,15.701-35,35S147.188,231.486,166.486,231.486z"/>
                <path d="M242.5,355c-46.911,0-89.35-29.619-105.604-73.703l-28.148,10.378C129.329,347.496,183.08,385,242.5,385
                    s113.171-37.504,133.752-93.325l-28.148-10.378C331.85,325.381,289.411,355,242.5,355z"/>
            </g>
            <g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g>
        </svg>,
    }

    const SVG2 = {
        default: <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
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
        person: <svg fill="#000" width="800px" height="800px" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 15.503A5.041 5.041 0 1 0 16 5.42a5.041 5.041 0 0 0 0 10.083zm0 2.215c-6.703 0-11 3.699-11 5.5v3.363h22v-3.363c0-2.178-4.068-5.5-11-5.5z"/>
        </svg>,
        heart: <svg fill="#000000" width="800px" height="800px" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
            <path d="M26.996 12.898c-.064-2.207-1.084-4.021-2.527-5.13-1.856-1.428-4.415-1.69-6.542-.132-.702.516-1.359 1.23-1.927 2.168-.568-.938-1.224-1.652-1.927-2.167-2.127-1.559-4.685-1.297-6.542.132-1.444 1.109-2.463 2.923-2.527 5.13-.035 1.172.145 2.48.788 3.803 1.01 2.077 5.755 6.695 10.171 10.683l.035.038.002-.002.002.002.036-.038c4.415-3.987 9.159-8.605 10.17-10.683.644-1.323.822-2.632.788-3.804z"/>
        </svg>,
        apple: <svg width="800px" height="800px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.52 12.46C16.508 11.8438 16.6682 11.2365 16.9827 10.7065C17.2972 10.1765 17.7534 9.74476 18.3 9.46C17.9558 8.98143 17.5063 8.5883 16.9862 8.31089C16.466 8.03349 15.8892 7.87923 15.3 7.86C14.03 7.76 12.65 8.6 12.14 8.6C11.63 8.6 10.37 7.9 9.40999 7.9C7.40999 7.9 5.29999 9.49 5.29999 12.66C5.30963 13.6481 5.48194 14.6279 5.80999 15.56C6.24999 16.84 7.89999 20.05 9.61999 20C10.52 20 11.16 19.36 12.33 19.36C13.5 19.36 14.05 20 15.06 20C16.79 20 18.29 17.05 18.72 15.74C18.0689 15.4737 17.5119 15.0195 17.1201 14.4353C16.7282 13.8511 16.5193 13.1634 16.52 12.46ZM14.52 6.59C14.8307 6.23965 15.065 5.82839 15.2079 5.38245C15.3508 4.93651 15.3992 4.46569 15.35 4C14.4163 4.10239 13.5539 4.54785 12.93 5.25C12.6074 5.58991 12.3583 5.99266 12.1983 6.43312C12.0383 6.87358 11.9708 7.34229 12 7.81C12.4842 7.82361 12.9646 7.71974 13.3999 7.50728C13.8353 7.29482 14.2127 6.98009 14.5 6.59H14.52Z" fill="#000000"/>
        </svg>,
        bulb: <svg width="800px" height="800px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path opacity="0.1" d="M7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12C17 13.3613 16.456 14.5955 15.5735 15.4972C15.2297 15.8484 14.9472 16.2663 14.8508 16.7482L14.8004 17H9.19961L9.14923 16.7482C9.05281 16.2663 8.77025 15.8484 8.42651 15.4972C7.54402 14.5955 7 13.3613 7 12Z" fill="#000000"/>
            <path d="M12 7C9.23858 7 7 9.23858 7 12C7 13.3613 7.54402 14.5955 8.42651 15.4972C8.77025 15.8484 9.05281 16.2663 9.14923 16.7482L9.67833 19.3924C9.86537 20.3272 10.6862 21 11.6395 21H12.3605C13.3138 21 14.1346 20.3272 14.3217 19.3924L14.8508 16.7482C14.9472 16.2663 15.2297 15.8484 15.5735 15.4972C16.456 14.5955 17 13.3613 17 12C17 9.23858 14.7614 7 12 7Z" stroke="#000000" strokeWidth="2"/>
            <path d="M10 17H14" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>,
        star: <svg fill="#000000" width="800px" height="800px" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 4.588l2.833 8.719H28l-7.416 5.387 2.832 8.719L16 22.023l-7.417 5.389 2.833-8.719L4 13.307h9.167L16 4.588z"/>
        </svg>,
        bird: <svg width="800px" height="800px" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M191.179 273.824C240.235 297.511 305.516 282.723 327.848 235.07C343.653 201.345 294.142 174.478 268.869 180.597C249.795 185.215 238.443 210.424 226.139 201.065C216.677 165.605 199.9 119.51 135.192 107.37C114.091 103.412 83.5311 110.64 102.336 135.815C116.496 154.766 137.36 163.983 158.442 173.765C164.792 176.714 169.78 183.842 176.581 185.72C178.199 186.166 181.717 185.007 181.525 186.671C181.105 190.238 113.899 155.977 108.125 179.498C103.955 196.484 152.426 206.208 162.693 208.177C163.338 208.3 167.696 208.583 167.631 209.126C167.291 212.044 128.996 205.366 122.548 219.126C113.925 237.519 146.169 239.099 156.097 238.053C164.394 237.176 172.809 236.947 180.889 235.438C181.156 235.389 194.153 233.997 169.23 238.769C147.16 242.995 90.4779 253.756 88.9641 262.487C87.4503 271.218 95.0462 273.682 99.275 281.556C103.504 289.429 106.52 291.001 110.939 295.051C115.357 299.1 142.753 259.14 172.051 268.915M323.418 199.974C348.126 209.727 352.589 199.404 329.977 213.31M291.997 210.007C291.781 209.411 291.563 208.813 291.345 208.215" stroke="#000000" stroke-opacity="0.9" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>,
        chat: <svg width="800px" height="800px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M22 10.787c0 4.854-4.253 8.788-9.5 8.788a10.22 10.22 0 0 1-2.684-.355c-1.881 1.241-4.233 1.617-5.485 1.73-.286.027-.434-.347-.24-.559.595-.65 1.431-1.803 1.715-3.368C4.073 15.43 3 13.225 3 10.787 3 5.934 7.253 2 12.5 2S22 5.934 22 10.787z" fill="#000000"/>
        </svg>,
        nigeria: <svg width="800px" height="800px" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" ariaHidden="true" role="img" className="iconify iconify--emojione-monotone" preserveAspectRatio="xMidYMid meet">
            <path d="M32 2C15.432 2 2 15.432 2 32s13.432 30 30 30s30-13.432 30-30S48.568 2 32 2zm-9.833 56.213V5.787C25.229 4.635 28.541 4 32 4s6.771.635 9.833 1.787v52.426C38.771 59.365 35.459 60 32 60s-6.771-.635-9.833-1.787z" fill="#000000"></path>
        </svg>,
        moon: <svg width="800px" height="800px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="24" height="24" fill="white"/>
            <path fillRule="evenodd" clipRule="evenodd" d="M8.23129 2.24048C9.24338 1.78695 10.1202 2.81145 9.80357 3.70098C8.72924 6.71928 9.38932 10.1474 11.6193 12.3765C13.8606 14.617 17.3114 15.2755 20.3395 14.1819C21.2206 13.8637 22.2173 14.7319 21.7817 15.7199C21.7688 15.7491 21.7558 15.7782 21.7427 15.8074C20.9674 17.5266 19.7272 19.1434 18.1227 20.2274C16.4125 21.3828 14.3957 22.0001 12.3316 22.0001H12.3306C9.93035 21.9975 7.6057 21.1603 5.75517 19.6321C3.90463 18.1039 2.64345 15.9797 2.18793 13.6237C1.73241 11.2677 2.11094 8.82672 3.2586 6.71917C4.34658 4.72121 6.17608 3.16858 8.20153 2.25386L8.23129 2.24048Z" fill="#323232"/>
        </svg>,
        checkmark: <svg width="800px" height="800px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 13L10 16L17 9" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>,
    }

    const CustomOption = ({ value, label }) => (
        <div className="CR2_options">
            {SVG[label.toLowerCase().split(" ").join("_")] || SVG["pie_chart"]}
            <span>{label}</span>
        </div>
    );

    const ShapeCustomOption = ({ value, label }) => (
        <div className="CR2_options">
            {SVG2[label.toLowerCase()]}
            <span>{label}</span>
        </div>
    );

    const handleMultiSelect = (values) => {
        if (values[values.length - 1]?.value === "Word Cloud") {
            setShowWordcloudShapesDropdown(true)
        } else {
            setShowWordcloudShapesDropdown(false)
        }

        const newArray = values.map(val => {
            if (val.value === "Text Analysis Data") {
                const data = reportData[val.value.toLocaleLowerCase().split(" ").join("")];
                const datasetData = {
                    labels: data.keywords ? data.keywords.map(keyword => keyword.word) : [],
                    datasets: [
                        {
                            label: data.type && data.score ? `Mood: ${data.type} with a score of ${data.score.toFixed(2)}` : "",
                            data: data.keywords ? data.keywords.map(keyword => keyword.score) : []
                        }
                    ],
                }
                return {
                    dataType: val.value,
                    data: datasetData,
                    datasetData: true,
                }
            }
            if (val.value === "Word Cloud") {
                return {
                    dataType: val.value,
                    imgStr: "pending",
                }
            }
            return {
                dataType: val.value,
                imgStr: reportData[val.value.toLocaleLowerCase().split(" ").join("")],
            }
        });

        console.log(newArray);
        updateCreateData("presentationData", newArray);
        setSelected(newArray);
    }

    const handleMultiSelect2 = (val) => {
        const currentSelectedVals = selected.slice();
        
        if (!val) {
            return setSelected(currentSelectedVals.map(item => {
                if (item.dataType === "Word Cloud") {
                    item.imgStr = "pending"
                    return item
                }
                return item
            }))
        }

        const matchingImageItem = reportData.wordcloud.find(item => item.shape === val.value);
        if (!matchingImageItem) return

        setSelected(currentSelectedVals.map(item => {
            if (item.dataType === "Word Cloud") {
                item.imgStr = matchingImageItem.image
                return item
            }
            return item
        }))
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
                {
                    showWordCloudShapesDropdown ? <>
                        <br />
                        <p>Select wordcloud shape</p>
                        <div className="CR2_multi">
                            <Select
                                className="select"
                                styles={customStyles}
                                options={wordcloudShapes}
                                formatOptionLabel={ShapeCustomOption}
                                isClearable={true}
                                isSearchable={true}
                                onChange={(val) => handleMultiSelect2(val)}
                            />
                        </div>
                    </> : <></>
                }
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
                            if (item.imgStr === "pending") return <></>
                            return <>
                                <li>
                                    <div className="notes__Container">
                                        <span>Notes</span>
                                        <input type={"text"} placeholder="Notes" onChange={(e) => handleCommentChange(e.target.value, index)} />
                                    </div>
                                    <div>
                                        {
                                            item.datasetData ? <PieChart data={item.data} /> :
                                            <img src={"data:image/png;base64," + item.imgStr} alt={item.dataType} />
                                        }
                                    </div> 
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
