import React, { useState, useEffect, useRef } from "react";
import "../../createReport.css";
import "./Page2.css";
import Select from "react-select";
import BarChart from "../../../../../../components/BarChart";
import DoughnutChart from "../../../../../../components/Doughnuts";
import CustomPolls from "../../../../../../components/Polls/Polls";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { CSVLink } from "react-csv";

const CreateReport2 = ({ updateCreateData, updateNextRoute, chartData, title }) => {

    const [image, setImage] = useState(null);
    const navigate = useNavigate();
    const dropdownRef = useRef(null);
    const SVG = {
        pie_chart:
        <svg width="21" height="24" viewBox="0 0 21 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20.9796 12.7657H10.771L3.55224 20.5336C5.02585 21.9326 6.83474 22.8585 8.77315 23.206C10.7116 23.5535 12.7017 23.3087 14.5172 22.4994C16.3328 21.6902 17.9008 20.3489 19.043 18.6281C20.1852 16.9074 20.8557 14.8762 20.9783 12.7657H20.9796ZM2.6243 19.5337C1.32422 17.948 0.463773 16.0015 0.140817 13.9156C-0.182139 11.8297 0.0453612 9.68819 0.797442 7.73456C1.54952 5.78093 2.796 4.09361 4.3951 2.86452C5.9942 1.63543 7.88174 0.913895 9.84305 0.781982V11.7672L2.6243 19.5351V19.5337ZM11.1556 0.781982V11.3534H20.9796C20.8196 8.60607 19.7333 6.01606 17.9244 4.06961C16.1156 2.12315 13.7086 0.954122 11.1556 0.781982Z" fill="#0076F7"/>
        </svg>,
        bar_chart:
        <svg width="39" height="36" viewBox="0 0 39 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.90279 27.1622V18.0625M17.644 27.1622V12.6027M25.3851 27.1622V23.5223M17.644 5.32298H6.03221C5.00566 5.32298 4.02116 5.70646 3.29529 6.38907C2.56941 7.07168 2.16162 7.99749 2.16162 8.96284V30.8021C2.16162 31.7674 2.56941 32.6932 3.29529 33.3758C4.02116 34.0584 5.00566 34.4419 6.03221 34.4419H29.2557C30.2823 34.4419 31.2668 34.0584 31.9926 33.3758C32.7185 32.6932 33.1263 31.7674 33.1263 30.8021V19.8825M31.191 1.68311V7.14291M31.191 12.6027V7.14291M31.191 7.14291H36.9969M31.191 7.14291H25.3851" stroke="#0060FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>,
        horizontal_bars:
        <svg width="31" height="37" viewBox="0 0 31 37" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15.627 1.68311C16.8999 1.68311 18.1249 2.16863 19.0523 3.04068L27.6976 11.1706C28.7024 12.1156 29.2722 13.4337 29.2722 14.8131V29.5882C29.2722 32.3496 27.0337 34.5882 24.2722 34.5882H7.05719C4.29577 34.5882 2.05719 32.3496 2.05719 29.5882V6.6831C2.05719 3.92168 4.29577 1.68311 7.05719 1.68311H15.627Z" stroke="#0060FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16.6367 1.68311V6.73743C16.6367 9.49885 18.8753 11.7374 21.6367 11.7374H29.2723" stroke="#0060FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9.83301 27.2759V21.7917" stroke="#0060FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15.6647 27.2759V19.9636" stroke="#0060FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21.4965 27.276V18.1357" stroke="#0060FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    }

    useEffect(() => {
        updateNextRoute("/client/dashboard/preview-report");
    }, [])

    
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
    const chartsData = {
        title: "Which do you prefer?",
        label: "Dano Vs Peak",
        labels: ["Dano", "Peak"],
        data: [19, 5],
        total: 24
    }
    
    const [ dataForCharts, setDataForCharts ] = useState([]);

    useEffect(() => {
        if (!chartData) {
            toast.info("No chart data.")
            return navigate(-1)
        }
        
        let data = Object.values(chartData).flat().map(dataItem => { return dataItem });
        
        setDataForCharts(data)

    }, [chartData])
    
    const [showDropdown, setShowDropdown] = useState(false);
    const [selected, setSelected] = useState([]);

    const selectOptions = ["Pie Chat","Bar Chat","Horizontal Bars"];

    const dataSourceType = ["Preview Report","Export as CSV"];
    const chartsType = {
        BarChart: (values) => <BarChart data={values} />,
        PieChart: (values) => <DoughnutChart data={values} />,
        HorizontalBars: (values) => <CustomPolls data={values} />,
    }

    const Data = [
        {label: "Pie Chart",value: "Pie Chart"},
        {label: "Bar Chart", value: "Bar Chart"},
        {label: "Horizontal Bars", value: "Horizontal Bars"}
    ]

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
                data: dataForCharts.map(data => data.data ? data.data : data.chartData).flat().filter(item => typeof item === "object"),
            }
        ));
        updateCreateData("presentationData", newArray);
        setSelected(newArray);
    }
    const handleCreate = () => {
        navigate("/client/dashboard/preview-report", {
            state: {data: selected, reportTitle: title}
        });
    }

    const load = true;
    const csvHeaders = [
        {label: "Title", key: "title"},
        {label: "Labels", key: "labels"},
        {label: "Total", key: "total"}
    ];
    const csvData = selected.map(val => {
        if (val.data.title) {
            return {
                title: val.data.title,
                labels: val.data.labels.map((label, index) => label + " - " + val.data.data[index]),
                total : String(val.data.total) 
            }
        }
        
        return val.data.map(dataItem => {
            return {
                title: dataItem.datasets ? dataItem.datasets[0].label : "",
                labels: dataItem.labels ? dataItem.labels.map((label, index) => label + " - " + dataItem.datasets[0].data[index]) : [],
                total: dataItem.datasets ? String(dataItem.datasets[0].data.reduce((a, b) => a + b, 0)) : '0'
            }
        })
    });
    const csvReport = {
        //add report title here
        filename: (title||"report")+".csv",
        headers: csvHeaders,
        data: csvData
    }
    return (
        <div className="report_content">
            <h1 className="CR2_h1">{title ? title : "My Report Presentation"}</h1>
            <div className="CR2">
                {image && <img src={image} style={{width: "250px", height: "150px", objectFit: "contain"}} />}
                <br />
                <div className="CR2_multi">
                    <Select
                        isMulti
                        className="select"
                        styles={customStyles}
                        // defaultValue={Data[0]}
                        options={Data}
                        formatOptionLabel={CustomOption}
                        isClearable={true}
                        isSearchable={true}
                        onChange={(val) => handleMultiSelect(val)}
                        // isOptionDisabled={() => state.jobs.length == 3}
                    />
                </div>
                {/* <div className="CR2_top">
                    
                    <div className="CR2_multi" style={{padding:"0px",background:"none"}}>
                        
                        <Select
                        isMulti
                        className="select"
                        styles={customStyles}
                        // defaultValue={Data[0]}
                        options={Data}
                        formatOptionLabel={CustomOption}
                        isClearable={true}
                        isSearchable={true}
                        onChange={(val) => handleMultiSelect(val)}
                        // isOptionDisabled={() => state.jobs.length == 3}
                        />
                    </div>
                    <div className="CR2_tops">
                        <div className="CR2_dropdown_initial" ref={dropdownRef}
                        onClick={() => setShowDropdown(!showDropdown)}>
                            <svg width="22" height="21" viewBox="0 0 22 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11 13.2333V1.06519M11 13.2333L7 9.17729M11 13.2333L15 9.17729M1 15.2614L1.621 17.7812C1.72915 18.2199 1.97882 18.6094 2.33033 18.8878C2.68184 19.1661 3.11501 19.3173 3.561 19.3174H18.439C18.885 19.3173 19.3182 19.1661 19.6697 18.8878C20.0212 18.6094 20.2708 18.2199 20.379 17.7812L21 15.2614" stroke="#0060FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            <span style={{color: "#0060FF"}}>Export</span>
                        </div>
                        <div className="CR2_dropdown">
                            {showDropdown && <>
                                <div onClick={() => handleCreate()}>
                                    <span>Preview Report</span>
                                </div>
                                <div>
                                    <CSVLink {...csvReport}>Export as CSV</CSVLink>
                                </div>
                            </>}
                        </div>
                    </div>
                </div> */}
                <div className="CR2_main">
                    {load  && <ul className="CR2_main_lists">
                        {React.Children.toArray(selected.map((val, idx) => {
                            return <>
                                {
                                    React.Children.toArray(val.data.map(chartDataItem => {
                                        if (chartDataItem && chartDataItem.datasets[0].data.length < 1) return <></>

                                        return <li>
                                            {chartsType[val.dataType.split(" ").join("")](chartDataItem)}
                                        </li>
                                    }))
                                }
                            </>
                        }))}
                    </ul>}
                </div>
            </div>
        </div>
    )
}

export default CreateReport2;