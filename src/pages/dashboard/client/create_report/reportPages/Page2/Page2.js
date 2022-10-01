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
import { ReportTextContent } from "../../../../../../components/ReportsFileLayout/ReportText";
import { LoadingSpinner } from "../../../../../../components/LoadingSpinner/Spinner";
import { generateAnalyticalData } from "../../../../../../services/userService";
import { ReportImageContent } from "../../../../../../components/ReportsFileLayout/ReportImage";
import { ReportJsonTableData } from "../../../../../../components/ReportsFileLayout/ReportJsonTableData";

const CreateReport2 = ({ updateCreateData, updateNextRoute, chartData, title, setCreateData }) => {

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
    const [ quanType, setQuanType ] = useState("surveyData");
    const [ currentQuanTypeOptions, setCurrentQuanTypeOptions ] = useState([]);
    const [ disableReportOptions, setDisableReportOptions ] = useState(true);
    const [ currentData, setCurrentData ] = useState([]);
    const [ currentDataColumns, setCurrentDataColumns ] = useState([]);
    const [ analyticsData, setAnalyticsData ] = useState(null);
    const [ quanItemSelected, setQuanItemSelected ] = useState(null);
    const [ selectedQuanItemQuestionsData, setSelectedQuanItemQuestionsData ] = useState([]);
    const [ insightsLoading, setInsightsLoading ] = useState(false);
    const [ insightToGet, setInsightToGet ] = useState(null);
    const [ firstColumnSelected, setFirstColumnSelected ] = useState(null);
    const [ otherColumnSelected, setOtherColumnSelected ] = useState(null);
    const [ selectedData, setSelectedData ] = useState([]);

    const handleRouteSelection = (route) => {
        setQuanType(route);
        setCurrentQuanTypeOptions([]);
        setSelectedData([]);
        setInsightToGet(null);
        setFirstColumnSelected(null);
        setOtherColumnSelected(null);
        setQuanItemSelected(null);
        setSelected([]);
    }

    const getArrayOfQuestionsAndAnswers = (inputArr) => {
        if (!Array.isArray(inputArr)) return []

        let extractedArr = inputArr.map(data => {
            if (!data.chartData) return {};

            let extractedData = data.chartData.map(dataItem => {
                if (dataItem.textType) return {
                    "question": dataItem.question,
                    "answers": dataItem.answers,
                }

                let questionAnswers = [];
                dataItem.datasets[0].data.forEach((val, index) => {
                    for (let i = 0; i < val; i++) questionAnswers.push(dataItem.labels[index]);
                });

                return {
                    "question": dataItem.datasets[0].label,
                    "answers": questionAnswers,
                }
            });
            return {
                "title": data.title,
                "data": extractedData,
            }
        });

        return extractedArr;
    }

    useEffect(() => {
        if (!chartData) {
            toast.info("No chart data.")
            return navigate(-1)
        }
        // let data = Object.values(chartData).flat().map(dataItem => { return dataItem });
        let data = chartData[quanType];
        setAnalyticsData(chartData);
        setDataForCharts(data);
        setCurrentQuanTypeOptions(data.map((dataItem, index) => ({"label": dataItem.title, "value": index})));

    }, [chartData])

    useEffect(() => {

        if (!quanItemSelected || insightsLoading) return setDisableReportOptions(true);

        setDisableReportOptions(false);

    }, [quanItemSelected, insightsLoading])

    useEffect(() => {

        if (!analyticsData) return

        const updatedData = analyticsData[quanType];
        
        setDataForCharts(updatedData);
        setCurrentQuanTypeOptions(updatedData.map((dataItem, index) => ({"label": dataItem.title, "value": index})));
        // setQuanItemSelected(null);
        
    }, [quanType, analyticsData])
    
    useEffect(() => {
        
        if (quanType === "surveyData" || quanType === "questionnaireData") {
            setSelectedQuanItemQuestionsData(getArrayOfQuestionsAndAnswers(dataForCharts));
        }

    }, [quanType, dataForCharts])

    const [showDropdown, setShowDropdown] = useState(false);
    const [selected, setSelected] = useState([]);

    const selectOptions = ["Pie Chat","Bar Chat","Horizontal Bars"];

    const dataSourceType = ["Preview Report","Export as CSV"];
    const chartsType = {
        BarChart: (values) => <BarChart data={values} addListElementWrapper={true} />,
        PieChart: (values) => <DoughnutChart data={values} addListElementWrapper={true} />,
        HorizontalBars: (values) => <CustomPolls data={values} addListElementWrapper={true} />,
        TextType: (values) => <ReportTextContent data={values} />,
        AssociationChart: (values) => <ReportImageContent data={values} />,
        CrossTabulationData: (values) => <ReportJsonTableData data={values} />,
        DescriptiveStatistics: (values) => <ReportJsonTableData data={values} />,
        ClusterChart: (values) => <ReportImageContent data={values} />,
        ConjointChart: (values) => <ReportImageContent data={values} />,
        MaxDifferenceChart: (values) => <ReportImageContent data={values} />,
    }

    const Data = [
        {label: "Pie Chart",value: "Pie Chart"},
        {label: "Bar Chart", value: "Bar Chart"},
        {label: "Horizontal Bars", value: "Horizontal Bars"},
    ]

    const DataPlus = [
        {label: "Pie Chart",value: "Pie Chart"},
        {label: "Bar Chart", value: "Bar Chart"},
        {label: "Horizontal Bars", value: "Horizontal Bars"},
        {label: "Text Data", value: "Text Type"},
        {label: "Association Chart", value: "Association Chart"},
        {label: "Cross Tabulation Data", value: "Cross Tabulation Data"},
        {label: "Descriptive Statistics", value: "Descriptive Statistics"},
        {label: "Cluster Chart", value: "Cluster Chart"},
        {label: "Conjoint Chart", value: "Conjoint Chart"},
        {label: "Max Difference Chart", value: "Max Difference Chart"},
    ]

    const extraInsightOptions = [
        "Association Chart",
        "Cross Tabulation Data",
        "Descriptive Statistics",
        "Cluster Chart",
        "Conjoint Chart",
        "Max Difference Chart"
    ]

    const insightsGenerated = [];

    const quantitativeRoutes = [
        {title: "surveys", dataKey: "surveyData" },
        {title: "polls", dataKey: "pollData" },
        {title: "trivias", dataKey: "triviaData" }, 
        {title: "questionnaires", dataKey: "questionnaireData"}
    ];

    const CustomOption = ({ value, label }) => (
        <div className="CR2_options">
            {SVG[label.toLowerCase().split(" ").join("_")] || SVG["pie_chart"]}
            <span>{label}</span>
        </div>
    );

    const handleQuanItemSelected = (val) => {
        setQuanItemSelected(val);
        if (quanType === "surveyData" || quanType === "questionnaireData") {
            const currentQuestionData = selectedQuanItemQuestionsData.find((data, index) => index === val.value);

            if (currentQuestionData) {
                setCurrentData(currentQuestionData.data);
                setCurrentDataColumns(currentQuestionData.data.map(item => item.question));
            }

        }
    }

    const handleMultiSelect = (values) => {
        setSelectedData(values);
        
        if (quanType === "surveyData" || quanType === "questionnaireData") {
            const itemSelected = values.slice(-1)[0];
            if (itemSelected && extraInsightOptions.includes(itemSelected.label)){
                const existingInsight = insightsGenerated.find(insight => insight === itemSelected.label);
                
                if (!existingInsight) {
                    insightsGenerated.push(itemSelected.label);
                    setInsightToGet(itemSelected.label);
                    setFirstColumnSelected(null);
                    setOtherColumnSelected(null);
                    return
                }else {
                    setInsightToGet(null);
                    // const currentData = selected.slice();
                    // currentData.filter(item => item.dataType !== itemSelected.label);
                    // // setSelected(values);
                    // return
                }
            }

            setInsightToGet(null);
        }
        const newArray = values.map(val => (
            {
                dataType: val.value,
                data: dataForCharts.map(data => data.chartData ? data.chartData : data).flat().filter(item => typeof item === "object"),
            }
        ));
        console.log(dataForCharts)
        console.log(newArray)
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
    // const csvData = selected.map(val => {
    //     if (!val.data) return {}

    //     if (val.data.title) {
    //         return {
    //             title: val.data.title,
    //             labels: val.data.labels.map((label, index) => label + " - " + val.data.data[index]),
    //             total : String(val.data.total) 
    //         }
    //     }
        
    //     return val.data.map(dataItem => {
    //         return {
    //             title: dataItem.datasets ? dataItem.datasets[0].label : "",
    //             labels: dataItem.labels ? dataItem.labels.map((label, index) => label + " - " + dataItem.datasets[0].data[index]) : [],
    //             total: dataItem.datasets ? String(dataItem.datasets[0].data.reduce((a, b) => a + b, 0)) : '0'
    //         }
    //     })
    // });
    const csvReport = {
        //add report title here
        filename: (title||"report")+".csv",
        headers: csvHeaders,
        // data: csvData
    }

    const handleColumnSelection = (col, val) => {
        if (col === "first") setFirstColumnSelected(val);
        if (col === "second") setOtherColumnSelected(val);

        const currentColumns = currentDataColumns.slice();
        let updatedColumnList;

        if (!Array.isArray(val)) {
            updatedColumnList = currentColumns.filter(column => column !== val);
        }else {
            updatedColumnList = currentColumns.filter(column => !val.includes(column));
        }

        setCurrentDataColumns(updatedColumnList);
    }

    const getInsights = async () => {
        if (!quanItemSelected) return toast.info(`Please select a ${quantitativeRoutes.find(item => item.dataKey === quanType).title.slice(0, -1)}`);
        
        let newForm = new FormData();

        if (insightToGet === "Association Chart") {
            if (!firstColumnSelected) return toast.info("Please select a column.");
            if (!otherColumnSelected) return toast.info("Please select another column.");

            currentData.forEach(item => { newForm.append("data[]", JSON.stringify(item)) });
            newForm.append("column_1", firstColumnSelected.value);
            newForm.append("column_2", otherColumnSelected.value);
            
            setInsightsLoading(true);

            try {
                const data = await (await generateAnalyticalData("association-data", newForm)).data;
                setSelected((prevData) => { return [ ...prevData,  { dataType: "Association Chart", imageType: true, imgUrl: data.image }]})
                // setCreateData((prevData) => { return [...prevData, "presentationData": [ ...prevData["presentationData"], { dataType: "Association Chart", imageType: true, imgUrl: data.image } ]]})
                // updateCreateData("presentationData", selected)
                setInsightsLoading(false);
            } catch (error) {
                console.log(error);
                setInsightsLoading(false);
            }
        }
        if (insightToGet === "Cross Tabulation Data") {
            if (!firstColumnSelected) return toast.info("Please select a column.");
            if (!otherColumnSelected) return toast.info("Please select another column.");

            currentData.forEach(item => { newForm.append("data[]", JSON.stringify(item)) });
            newForm.append("col_to_analyze", firstColumnSelected.value);
            otherColumnSelected.forEach(val => { newForm.append("other_columns[]", val.value) });
            
            setInsightsLoading(true);

            try {
                const data = await (await generateAnalyticalData("cross-tabulation-data", newForm)).data;
                // table data
                setSelected((prevData) => { return [ ...prevData,  { dataType: "Cross Tabulation Data", tableType: true, tableData: data.table_data }]})
                updateCreateData("presentationData", selected)
                setInsightsLoading(false);
            } catch (error) {
                console.log(error);
                setInsightsLoading(false);
            }
        }
        if (insightToGet === "Descriptive Statistics"){

            currentData.forEach(item => { newForm.append("data[]", JSON.stringify(item)) });
            setInsightsLoading(true);

            try {
                const data = await (await generateAnalyticalData("descriptive-data", newForm)).data;
                // table data
                console.log(data)
                setSelected((prevData) => { return [ ...prevData,  { dataType: "Descriptive Statistics", tableType: true, tableData: data.table_data }]})
                updateCreateData("presentationData", selected)
                setInsightsLoading(false);
            } catch (error) {
                console.log(error);
                setInsightsLoading(false);
            }
        }
        if (insightToGet === "Cluster Chart"){
            if (!firstColumnSelected) return toast.info("Please select a column.");

            currentData.forEach(item => { newForm.append("data[]", JSON.stringify(item)) });
            newForm.append("column_to_analyze", firstColumnSelected.value);
            
            setInsightsLoading(true);

            try {
                const data = await (await generateAnalyticalData("cluster", newForm)).data;
                setSelected((prevData) => { return [ ...prevData,  { dataType: "Cluster Chart", imageType: true, imgUrl: data.image }]})
                updateCreateData("presentationData", selected)
                setInsightsLoading(false);
            } catch (error) {
                console.log(error);
                setInsightsLoading(false);
            }
        }
        if (insightToGet === "Conjoint Chart"){
            if (!firstColumnSelected) return toast.info("Please select a column.");

            currentData.forEach(item => { newForm.append("data[]", JSON.stringify(item)) });
            newForm.append("col_to_analyze", firstColumnSelected.value);
            otherColumnSelected.forEach(val => { newForm.append("other_columns[]", val.value) });
            
            setInsightsLoading(true);

            try {
                const data = await (await generateAnalyticalData("conjoint-insight", newForm)).data;
                setSelected((prevData) => { return [ ...prevData,  { dataType: "Conjoint Chart", imageType: true, imgUrl: data.image }]})
                updateCreateData("presentationData", selected)
                setInsightsLoading(false);
            } catch (error) {
                console.log(error);
                setInsightsLoading(false);
            }
        }
        if (insightToGet === "Max Difference Chart"){
            if (!firstColumnSelected) return toast.info("Please select a column.");

            currentData.forEach(item => { newForm.append("data[]", JSON.stringify(item)) });
            newForm.append("column_to_analyze", firstColumnSelected.value);
            
            setInsightsLoading(true);

            try {
                const data = await (await generateAnalyticalData("max-difference-insight", newForm)).data;
                setSelected((prevData) => { return [ ...prevData,  { dataType: "Max Difference Chart", imageType: true, imgUrl: data.image }]})
                updateCreateData("presentationData", selected)
                setInsightsLoading(false);
            } catch (error) {
                console.log(error);
                setInsightsLoading(false);
            }
        }
    }

    return (
        <div className="report_content">
            <h1 className="CR2_h1">{title ? title : "My Report Presentation"}</h1>
            <div className="CR2">
                {image && <img src={image} style={{width: "250px", height: "150px", objectFit: "contain"}} alt="" />}
                <div className="analytics_routes_div">
                    <>
                    {
                        React.Children.toArray(quantitativeRoutes.map((val, idx) => {
                            return <div className="analytics_routes" 
                                onClick={() => handleRouteSelection(val.dataKey)}
                                style={{
                                    background: quanType === val.dataKey ? "#DDE9F6" : "#F9F9F9", 
                                    color: quanType === val.dataKey ? "#0076F7" : "#7D8083"
                                }}>
                                    {val.title}
                            </div>
                        }))
                    }
                    </> 
                </div>
                <p style={{ marginTop: "20px"}}>Your {quantitativeRoutes.find(route => route.dataKey === quanType).title}</p>
                <div className="mini__Select__Container">
                    <Select
                        className="select"
                        styles={customStyles}
                        value={quanItemSelected}
                        options={currentQuanTypeOptions}
                        isClearable={true}
                        isSearchable={true}
                        onChange={(val) => handleQuanItemSelected(val)}
                        isDisabled={insightsLoading ? true : false}
                    />
                </div>
                <br />
                <p>Chart Options</p>
                <div className="CR2_multi">
                    <Select
                        isMulti
                        className="select"
                        styles={customStyles}
                        // defaultValue={Data[0]}
                        value={selectedData}
                        options={(quanType === "surveyData" || quanType === "questionnaireData") ? DataPlus : Data}
                        formatOptionLabel={CustomOption}
                        isClearable={true}
                        isSearchable={true}
                        onChange={(val) => handleMultiSelect(val)}
                        isDisabled={(insightsLoading || disableReportOptions) ? true : false}
                        // isOptionDisabled={() => state.jobs.length == 3}
                    />
                </div>
                {
                    insightToGet && 
                    <div>
                        {
                            insightToGet === "Association Chart" ? <div className="extra__Insights__Info__Container">
                                <div>
                                    <p>First Question</p>
                                    <Select
                                        className="select"
                                        styles={customStyles}
                                        value={firstColumnSelected}
                                        options={currentDataColumns.map(_ => ({ label: _, value: _}))}
                                        isClearable={true}
                                        isSearchable={true}
                                        isDisabled={(insightsLoading || disableReportOptions) ? true : false}
                                        onChange={(val) => handleColumnSelection("first", val)}
                                    />
                                </div>
                                <div>
                                    <p>Other Question(s)</p>
                                    <Select
                                        className="select"
                                        styles={customStyles}
                                        options={currentDataColumns.map(_ => ({ label: _, value: _}))}
                                        isClearable={true}
                                        isSearchable={true}
                                        isDisabled={(insightsLoading || disableReportOptions || !firstColumnSelected) ? true : false}
                                        onChange={(val) => handleColumnSelection("second", val)}
                                    />
                                </div>
                                <button onClick={() => getInsights()}>{insightsLoading ? <LoadingSpinner /> : 'Go'}</button>
                            </div> :
                            insightToGet === "Cross Tabulation Data" ? <div className="extra__Insights__Info__Container">
                                <div>
                                    <p>First Question</p>
                                    <Select
                                        className="select"
                                        styles={customStyles}
                                        options={currentDataColumns.map(_ => ({ label: _, value: _}))}
                                        isClearable={true}
                                        isSearchable={true}
                                        isDisabled={(insightsLoading || disableReportOptions) ? true : false}
                                        onChange={(val) => handleColumnSelection("first", val)}
                                    />
                                </div>
                                <div>
                                    <p>Other Question(s)</p>
                                    <Select
                                        className="select"
                                        isMulti
                                        styles={customStyles}
                                        options={currentDataColumns.map(_ => ({ label: _, value: _}))}
                                        isClearable={true}
                                        isSearchable={true}
                                        isDisabled={(insightsLoading || disableReportOptions || !firstColumnSelected) ? true : false}
                                        onChange={(val) => handleColumnSelection("second", val)}
                                    />
                                </div>
                                <button onClick={() => getInsights()}>{insightsLoading ? <LoadingSpinner /> : 'Go'}</button>
                            </div> :
                            insightToGet === "Descriptive Statistics" ? <>
                                <div className="extra__Insights__Info__Container">
                                    <button style={{ marginLeft: "0"}} onClick={() => getInsights()}>{insightsLoading ? <LoadingSpinner /> : 'Go'}</button>
                                </div>
                            </> :
                            insightToGet ===  "Cluster Chart" ? <div className="extra__Insights__Info__Container">
                                <div>
                                    <p>Question to analyze</p>
                                    <Select
                                        className="select"
                                        styles={customStyles}
                                        options={currentDataColumns.map(_ => ({ label: _, value: _}))}
                                        isClearable={true}
                                        isSearchable={true}
                                        isDisabled={(insightsLoading || disableReportOptions) ? true : false}
                                        onChange={(val) => handleColumnSelection("first", val)}
                                    />
                                </div>
                                <button onClick={() => getInsights()}>{insightsLoading ? <LoadingSpinner /> : 'Go'}</button>
                            </div> :
                            insightToGet === "Conjoint Chart" ? <div className="extra__Insights__Info__Container">
                                <div>
                                    <p>First Question</p>
                                    <Select
                                        className="select"
                                        styles={customStyles}
                                        options={currentDataColumns.map(_ => ({ label: _, value: _}))}
                                        isClearable={true}
                                        isSearchable={true}
                                        isDisabled={(insightsLoading || disableReportOptions) ? true : false}
                                        onChange={(val) => handleColumnSelection("first", val)}
                                    />
                                </div>
                                <div>
                                    <p>Other Question(s)</p>
                                    <Select
                                        isMulti
                                        className="select"
                                        styles={customStyles}
                                        options={currentDataColumns.map(_ => ({ label: _, value: _}))}
                                        isClearable={true}
                                        isSearchable={true}
                                        isDisabled={(insightsLoading || disableReportOptions || !firstColumnSelected) ? true : false}
                                        onChange={(val) => handleColumnSelection("second", val)}
                                    />
                                </div>
                                <button onClick={() => getInsights()}>{insightsLoading ? <LoadingSpinner /> : 'Go'}</button>
                            </div> :
                            insightToGet === "Max Difference Chart" ? <div className="extra__Insights__Info__Container">
                                <div>
                                    <p>Question to analyze</p>
                                    <Select
                                        className="select"
                                        styles={customStyles}
                                        options={currentDataColumns.map(_ => ({ label: _, value: _}))}
                                        isClearable={true}
                                        isSearchable={true}
                                        isDisabled={(insightsLoading || disableReportOptions) ? true : false}
                                        onChange={(val) => handleColumnSelection("first", val)}
                                    />
                                </div>
                                <button onClick={() => getInsights()}>{insightsLoading ? <LoadingSpinner /> : 'Go'}</button>
                            </div> : <></>
                        }
                    </div>
                }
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
                            console.log(val)
                            return <>
                                {
                                    !val.data ? <>
                                        {
                                            val.imageType ? <>
                                                {chartsType[val.dataType.split(" ").join("")](val)}
                                            </> :

                                            val.tableType ? <>
                                                {
                                                    Array.isArray(val.tableData) ? 
                                                    
                                                    React.Children.toArray(val.tableData.map(dataItem => {
                                                        return <>
                                                            {chartsType[val.dataType.split(" ").join("")]({ tableData: dataItem })}
                                                        </>
                                                    })) :
                                                    <>
                                                        {chartsType[val.dataType.split(" ").join("")](val)}
                                                    </>
                                                }
                                            </> : <></>
                                        }
                                    </> :

                                    React.Children.toArray(val.data.map(chartDataItem => {
                                        if (chartDataItem && chartDataItem.textType) return <>
                                            {chartsType[val.dataType.split(" ").join("")](chartDataItem)}
                                        </>

                                        if (chartDataItem && chartDataItem.datasets && chartDataItem.datasets[0].data.length < 1) return <></>
                                        if (chartDataItem && !chartDataItem.datasets && chartDataItem.data && chartDataItem.data.length < 1) return <></>

                                        return <>
                                            {chartsType[val.dataType.split(" ").join("")](chartDataItem)}
                                        </>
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