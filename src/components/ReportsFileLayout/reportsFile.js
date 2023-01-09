import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation, useNavigate, useParams } from "react-router-dom";
import html2canvas from "html2canvas";
import "./reportsFile.css";
import ReportBarChart from "./ReportBarChart";
import ReportDoughnutChart from "./ReportDoughnut";
import ReportPolls from "./ReportPolls/ReportPolls";
// import pages from "./data";
import { LoadingSpinner } from "../LoadingSpinner/Spinner";
import ReportModal from "../ReportsModal/reportsModal";
import PresentationProgressSidebar from "../../layout/progress_sidebar/presentationProgress";
import { ReportJsonTableData } from "./ReportJsonTableData";
import { ReportTextContent } from "./ReportText";
import { getReportForExternalUser, saveReport } from "../../services/userService";
import { yaarnBoxMaxToken } from "../../context/UserContext";
import { toast } from "react-toastify";
import { useReportsContext } from "../../context/ReportsContext";
import ReportScatterChart from "./ReportScatterChart";
import ReportRadarChart from "./ReportRadarChart";
import ReportLineChart from "./ReportLineChart";
import ReportAreaChart from "./ReportAreaChart";
import SunburstChart from "../Charts/SunburstChart";
import BoxPlotChart from "../Charts/BoxPlot";
import SurfaceChart from "../Charts/SurfaceChart";
import FunnelChart from "../Charts/FunnelChart";
import StockChart from "../Charts/StockChart";
import WaterfallChart from "../Charts/WaterfallChart";
import TreemapChart from "../Charts/TreemapChart";
import TablesPlot from "../Charts/TablesPlot";
import { formatDataForPolls } from "./reportUtil";
import PieChart from "../PieChart";
import ReportFileContent from "./ReportFileContent/ReportFileContent";


const ReportsPresentation = ({ full, hidePublishButton }) => {

    const [loading, setLoading] = useState(true);
    const [pagesSnaps, setPagesSnaps] = useState([]);
    const [selectedIdx, setSelectedIdx] = useState(0);
    const [percent, setPercent] = useState(100);
    const [showSlides, setShowSlides] = useState(true);
    const path = window.location.pathname;
    const [viewProgress, setViewProgress] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const [ slideData, setSlideData ] = useState([]);
    const [ reportTitle, setReportTitle ] = useState(null);
    const [ presentationData, setPresentationData ] = useState([]);
    const [frontendData, setFrontendData] = useState([]);
    const { newReport, setNewReport } = useReportsContext();
    const [ publishReportLoading, setPublishReportLoading ] = useState(false);
    const { id } = useParams();
    const [ dataLoading, setDataLoading ] = useState(false);
    const [ researchType, setResearchType ] = useState("");

    useEffect(() => {

        if (!location.state || !location.state.data || !location.state.reportTitle || !location.state.researchType) return
        
        console.log('passed data ->', location.state.data)
        console.log('passed research type ->', location.state.researchType)
        console.log('report title ->', location.state.reportTitle)
        
        let presentationSlideData = location.state.data.map(dataItem => {
            if (dataItem.dataType === "Word Cloud") return [
                {
                    title: dataItem.title ? dataItem.title : dataItem.dataType,
                    imgStr: dataItem.imgStr,
                    displayType: dataItem.dataType,
                }
            ]

            if (dataItem.dataType === "Heat Map") return [
                {
                    title: dataItem.title ? dataItem.title : dataItem.dataType,
                    imgStr: dataItem.imgStr,
                    displayType: dataItem.dataType,
                }
            ]

            if (dataItem.dataType === "Text Analysis Data") return [
                {
                    title: dataItem.title ? dataItem.title : dataItem.dataType,
                    labels: dataItem.data.labels ? dataItem.data.labels : [],
                    datasets: dataItem.data.datasets ? dataItem.data.datasets : [],
                    total: dataItem.data.datasets ? dataItem.data.datasets[0].data.reduce((a, b) => a + b, 0) : 0,
                    displayType: dataItem.dataType,
                }
            ]

            if (dataItem.dataType === "Text Type") return [
                {
                    title: dataItem.title ? dataItem.title : dataItem.dataType,
                    displayType: dataItem.dataType,
                    textData: true,
                    data: dataItem.data.filter(item => item.textType),
                }
            ]

            if (dataItem.dataType === "File Data") return [
                {
                    title: dataItem.title ? dataItem.title : dataItem.dataType,
                    displayType: dataItem.dataType,
                    fileData: true,
                    data: dataItem.data.filter(item => item.uploadType),
                }
            ]

            if (dataItem.dataType === "Cluster Chart" || dataItem.dataType === "Conjoint Chart" || dataItem.dataType === "Max Difference Chart") return [
                {
                    title: dataItem.title ? dataItem.title : dataItem.dataType,
                    displayType: dataItem.dataType,
                    imgStr: dataItem.imgUrl,
                }
            ]

            if (dataItem.dataType === "Cross Tabulation Data" || dataItem.dataType === "Descriptive Statistics" || dataItem.dataType === "Correlation" || dataItem.dataType === "Regression") return [
                {
                    title: dataItem.title ? dataItem.title : dataItem.dataType,
                    displayType: dataItem.dataType,
                    tableData: JSON.stringify(dataItem.tableData),
                    rowNameData: dataItem.rowNameData,
                    hideLastColumn: dataItem.dataType ===  "Cross Tabulation Data" ? true : false 
                }
            ]
            
            if (!dataItem.data) return []

            return dataItem.data.map(item => {
                if (item.data) return {...item, chartsType: dataItem.dataType === "Pie Chart" ? "Doughnut" : dataItem.dataType === "Horizontal Bars" ? "Polls" : dataItem.dataType === "Line Graph" ? "Line" : dataItem.dataType === "Scatter Plot" ? "Scatter" : dataItem.dataType === "Area Chart" ? "Area" : dataItem.dataType === "Radar Chart" ? "Radar" : "Bar"}
                return {
                    title: item.datasets ? item.datasets[0].label: "",
                    labels: item.labels,
                    datasets: item.datasets ? item.datasets : [],
                    total: item.datasets ? item.datasets[0].data.reduce((a, b) => a + b, 0) : 0,
                    chartsType: 
                        dataItem.dataType === "Pie Chart" ? "Doughnut" : 
                        dataItem.dataType === "Horizontal Bars" ? "Polls" : 
                        dataItem.dataType === "Line Graph" ? "Line" : 
                        dataItem.dataType === "Scatter Plot" ? "Scatter" : 
                        dataItem.dataType === "Area Chart" ? "Area" : 
                        dataItem.dataType === "Radar Chart" ? "Radar" :

                        dataItem.dataType === "Sunburst Chart" ? "Sunburst" :
                        dataItem.dataType === "Box and Whisker Chart" ? "Box" :
                        dataItem.dataType === "Surface Chart" ? "Surface" :
                        dataItem.dataType === "Funnel Chart" ? "Funnel" :
                        dataItem.dataType === "Stock Chart" ? "Stock" :
                        dataItem.dataType === "Waterfall Chart" ? "Waterfall" :
                        dataItem.dataType === "Treemap Chart" ? "Treemap" :
                        dataItem.dataType === "Tables Plot" ? "Tables" :

                        "Bar",
                }
            }).filter(item => item.total > 0)
        })
        
        // setFrontendData(formatDataForPolls(presentationSlideData));
        setSlideData(presentationSlideData);
        // setSlideData(formatDataForPolls(presentationSlideData));
        setReportTitle(location.state.reportTitle);
        setResearchType(location.state.researchType);
        setPresentationData(presentationSlideData.flat());

    }, [location])

    useEffect(() => {
        
        if (!id) return

        setDataLoading(true);
        setLoading(true);

        getReportForExternalUser(id).then(res => {
            if (!res.data.data) return setDataLoading(false);
            // console.log(res.data.data)
            let presentationSlideData = res.data.data.map(dataItem => {
                if (dataItem.dataType === "Word Cloud") return [
                    {
                        title: dataItem.title ? dataItem.title : dataItem.dataType,
                        imgStr: dataItem.imgStr,
                        displayType: dataItem.dataType,
                    }
                ]
    
                if (dataItem.dataType === "Heat Map") return [
                    {
                        title: dataItem.title ? dataItem.title : dataItem.dataType,
                        imgStr: dataItem.imgStr,
                        displayType: dataItem.dataType,
                    }
                ]
    
                if (dataItem.dataType === "Text Analysis Data") return [
                    {
                        title: dataItem.title ? dataItem.title : dataItem.dataType,
                        labels: dataItem.labels ? dataItem.labels : [],
                        datasets: dataItem.datasets ? dataItem.datasets : [],
                        total: dataItem.datasets ? dataItem.datasets[0].data.reduce((a, b) => a + b, 0) : 0,
                        displayType: dataItem.dataType,
                    }
                ]
    
                if (dataItem.dataType === "Text Type") return [
                    {
                        title: dataItem.title ? dataItem.title : dataItem.dataType,
                        displayType: dataItem.dataType,
                        textData: true,
                        data: [{question: dataItem.question, answers: dataItem.answers}],
                    }
                ]

                if (dataItem.dataType === "File Data") return [
                    {
                        title: dataItem.title ? dataItem.title : dataItem.dataType,
                        displayType: dataItem.dataType,
                        fileData: true,
                        data: [dataItem],
                    }
                ]
    
                if (dataItem.dataType === "Cluster Chart" || dataItem.dataType === "Conjoint Chart" || dataItem.dataType === "Max Difference Chart") return [
                    {
                        title: dataItem.title ? dataItem.title : dataItem.dataType,
                        displayType: dataItem.dataType,
                        imgStr: dataItem.imgStr,
                    }
                ]
    
                if (dataItem.dataType === "Cross Tabulation Data" || dataItem.dataType === "Descriptive Statistics" || dataItem.dataType === "Correlation" || dataItem.dataType === "Regression") {
                    let [newTabularData, crossTabularData] = [ [], [] ];
                    
                    if (dataItem.dataType === "Cross Tabulation Data") {
                        crossTabularData = dataItem.tableData.map(item => {
                            const columns = [...new Set(item.flatMap(Object.keys))];
                            for (let i = 0; i < columns.length; i++) {
                                const singleSelectedDataItems = [];
                                let numOfItems = item.length / columns.length;
                                let [ newObj, totalObjKey, percentPresent ] = [ {}, "", false ];
                                
                                for (let j = i; j < item.length; j += numOfItems) singleSelectedDataItems.push(item[j]);
                                for (let k = 0; k < singleSelectedDataItems.length; k++ ) Object.assign(newObj, singleSelectedDataItems[k]);
                                
                                if (newObj["Total"]) {
                                    delete newObj["Total"];
                                    totalObjKey = "Total";
                                }
                                if (newObj["('Total', '')"]) {
                                    delete newObj["('Total', '')"];
                                    totalObjKey = "('Total', '')";
                                }
    
                                const newTotalValue = Object.values(newObj || {}).map(val => {
                                    if (val.includes("%")) {
                                        percentPresent = true;
                                        return Number(val.slice(0, -1));
                                    }
                                    return Number(val)
                                }).reduce((a, b) => a + b, 0).toFixed(2);
    
                                newObj[totalObjKey] = percentPresent ? newTotalValue + "%" : newTotalValue;
                                newTabularData.push(newObj);
                            }
                            return newTabularData
                        })
                    } else {
                        const columns = [...new Set(dataItem.tableData.flatMap(Object.keys))]
                        for (let i = 0; i < columns.length; i++) {
                            const singleSelectedDataItems = [];
                            let [ numOfItems, newObj ] = [ dataItem.tableData.length / columns.length , {} ];
                            
                            for (let j = i; j < dataItem.tableData.length; j += numOfItems) singleSelectedDataItems.push(dataItem.tableData[j]);
                            for (let k = 0; k < singleSelectedDataItems.length; k++ ) Object.assign(newObj, singleSelectedDataItems[k]);
                            
                            newTabularData.push(newObj);
                        }
                    }
                    
                    return [
                    {
                        title: dataItem.title ? dataItem.title : dataItem.dataType,
                        displayType: dataItem.dataType,
                        tableData: JSON.stringify(dataItem.dataType ===  "Cross Tabulation Data" ? crossTabularData : newTabularData),
                        rowNameData: dataItem.rowNameData,
                        hideLastColumn: dataItem.dataType ===  "Cross Tabulation Data" ? true : false,
                        fromBackend: true,
                        multipleTables: dataItem.multipleTables,
                    }
                ]}

                if (!dataItem.datasets) return []
                
                return [
                    {
                        title: dataItem.datasets ? dataItem.datasets[0].label: "",
                        labels: dataItem.labels,
                        datasets: dataItem.datasets ? dataItem.datasets : [],
                        total: dataItem.total,
                        chartsType: dataItem.dataType,
                    }
                ]
            })
            // console.log(presentationSlideData)
            setSlideData(presentationSlideData);
            // setSlideData(formatDataForPolls(presentationSlideData));
            setReportTitle(res.data.title);
            setDataLoading(false);

        }).catch(err => {
            console.log(err);
            setDataLoading(false);
            toast.error(err.response.data ? err.response.data : err.message)
        })
        // console.log(id)
    }, [id])

    const chartForm = {
        Bar: (values) => <ReportBarChart data={values} percent={percent} />,
        Doughnut: (values) => <ReportDoughnutChart data={values} percent={percent} />,
        Polls: (values) => <ReportPolls data={values} percent={percent} />,
        Line: (values) => <ReportLineChart data={values} percent={percent} />,
        Scatter: (values) => <ReportScatterChart data={values} percent={percent} />,
        Radar: (values) => <ReportRadarChart data={values} percent={percent} />,
        Area: (values) => <ReportAreaChart data={values} percent={percent} />,
        Sunburst: (values) => <SunburstChart data={values} />,
        Box: (values) => <BoxPlotChart data={values} />,
        Surface: (values) => <SurfaceChart data={values} />,
        Funnel: (values) => <FunnelChart data={values} />,
        Stock: (values) => <StockChart data={values} />,
        Waterfall: (values) => <WaterfallChart data={values} />,
        Treemap: (values) => <TreemapChart data={values} />,
        Tables: (values) => <TablesPlot data={values} />,
    }

    useEffect(() => {
        const handleLoad = async () => {
            let images = [];
            for(var i=0;i<slideData.flat().length;i++) {
                const ele = document.getElementById(`PAGE-${i+1}`);
                const canvas = await html2canvas(ele, {logging: true, letterRendering: 1, useCORS: true, allowTaint: true});
                const imgData = canvas.toDataURL('img/png', 1.0);
                images.push({
                    img: imgData,
                    height: canvas.height,
                    width: canvas.width
                });
            }
            setPagesSnaps(images);
        }
        const observerOptions = {
            threshold: 0.3
        }
        const handleObserver = () => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if(entry.isIntersecting) {
                        const { id } = entry.target;
                        setSelectedIdx(id.split("-")[1] - 1);
                    }
                })
            }, observerOptions);
            document.querySelectorAll('.rp__PageContainer').forEach((ele) => {
                if(ele) observer.observe(ele);
            });
        }
        setTimeout(() => {
            handleLoad();
            handleObserver();
            setLoading(false);
        }, 1000);
    }, [slideData]);

    const handlePageSelected = (index) => {
        const ele = document.getElementById(`pg-${index+1}`);
        ele.scrollIntoView({
            behavior: "smooth"
        });
        setSelectedIdx(index);
    }

    const getDimension = (val) => {
        return `${((percent/100) * val).toFixed(2)}px`;
    }

    const addPercent = () => {
        setPercent(Math.min(110, percent+10));
    }

    const reducePercent = () => {
        setPercent(Math.max(70, percent-10));
    }

    const handlePublishButtonClick = async () => {
        if (loading || publishReportLoading) return

        if (reportTitle && presentationData.length > 0) {
            if (newReport) return navigate("/client/dashboard/reports/create/share");
            
            setPublishReportLoading(true);
            let formattedPresentationData = presentationData.map(item => {
                if(item.chartsType) item.dataType = item.chartsType;
                if(item.displayType) item.dataType = item.displayType;
                return item
            })
            const dataToPost = {
                data: formattedPresentationData,
                title: reportTitle,
                researchType: researchType,
            }
            // console.log(dataToPost)
            try {
                const token = localStorage.getItem(yaarnBoxMaxToken);
                if (!token) return setPublishReportLoading(false);

                const response = await (await saveReport(token, dataToPost)).data;
                setNewReport(response);
                setPublishReportLoading(false);
                toast.success("Successfully published report!")
                navigate(`/client/dashboard/reports/create/share/${response._id}`);
            } catch (error) {
                console.log(error)
                setPublishReportLoading(false);
                toast.error(error.response ? error.response.data : error.message)
            }
        }
    }

    if (dataLoading) return <LoadingSpinner width={"6rem"} height={"6rem"} />

    return (
        <div className={`rp__Container${full?"":"_full"}`}>
            <div className="rp__Wrapper">
                <div className="rp__Top">
                    <h1>{reportTitle ? reportTitle : 'My Report'}</h1>
                    <div className="rp__Top__Left">
                        {!hidePublishButton && <div className="publish__Button"
                        onClick={() => handlePublishButtonClick()}>
                            {
                                publishReportLoading ? <LoadingSpinner /> :
                                <>
                                    <svg version="1.1" id="Capa_1" 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
                                    fill="white"
                                    width="27.361px" height="27.361px" viewBox="0 0 27.361 27.361" 
                                    style={{enableBackground:"new 0 0 27.361 27.361",color:"white"}}
                                    xmlSpace="preserve">
                                        <g>
                                            <path d="M18.033,21.351v-5.389H8.707C3.898,15.962,0,19.857,0,24.667v-9.12c0-4.809,3.898-8.706,8.707-8.706h9.326V2.695
                                                l9.328,9.328L18.033,21.351z" fill="white"/>
                                        </g>
                                    </svg>
                                    <span style={{marginLeft: "10px"}}>Publish</span>
                                </>
                            }
                        </div>}
                        {!path.includes("research/reports") && <div className="progress__Button"
                        onClick={() => setViewProgress(!viewProgress)}>
                            <svg width="25" height="20" viewBox="0 0 25 20" fill="none" 
                            xmlns="http://www.w3.org/2000/svg">
                                <rect width="20" height="2" fill="white"/>
                                <rect y="8" width="20" height="2" fill="white"/>
                                <rect y="16" width="20" height="2" fill="white"/>
                            </svg>
                            <span style={{marginLeft: "10px"}}>{viewProgress?"Hide":"Show"} Progress</span>
                        </div>}
                    </div>
                </div>
                <div className="rp__Main">
                    <div className={`rp__Main__Div ${(showSlides||viewProgress)?"shrink":"grow"}`}>
                        <div className="rp__Main__Container">
                            {!showSlides && <div className="rp__Side__Toggler"
                            onClick={() => setShowSlides(true)}>
                                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9.73.472a5.695 5.695 0 014.54 0l9.158 3.981c.762.332.762 1.413 0 1.745l-9.158 3.98a5.695 5.695 0 01-4.54 0L.571 6.199c-.763-.332-.763-1.413 0-1.745L9.729.473z" fill="#fff"></path>
                                    <path opacity="0.6" d="M4.44 9.445L.572 11.127c-.763.332-.763 1.413 0 1.745l9.157 3.98c1.449.63 3.093.63 4.542 0l9.157-3.98c.762-.332.762-1.413 0-1.745L19.56 9.445l-4.801 2.088a6.918 6.918 0 01-5.516 0L4.44 9.445z" fill="#fff">
                                    </path><path opacity="0.3" d="M4.44 16.12L.572 17.803c-.763.332-.763 1.413 0 1.745l9.157 3.98c1.449.63 3.093.63 4.542 0l9.157-3.98c.762-.332.762-1.413 0-1.745l-3.868-1.681-4.801 2.087a6.917 6.917 0 01-5.517 0L4.44 16.121z" fill="#fff"></path>
                                </svg>
                            </div>}
                            <ul className="rp__Pages">
                                {slideData.flat().map((chart, idx) => (
                                    <li className="rp__PageContainer"
                                    style={{width: getDimension(1185), height: "auto"}}
                                    key={`pg-${idx}`} id={`pg-${idx+1}`}>
                                        <div className="rp__PageContainer__Top">{idx+1}</div>
                                        <div className="rp__PageContent" 
                                        id={`PAGE-${idx+1}`}  
                                        style={{width: "100%", height: getDimension(850)}}>
                                            {
                                                <div className="rp__PageChartCard"
                                                style={{width: "90%", height: "90%"}}
                                                >
                                                    {
                                                        chart.displayType ? <>
                                                            <div style={chart.textData && { width: "100%" } }>
                                                                <h3>{chart.title}</h3>
                                                                {
                                                                    chart.imgStr ?
                                                                    
                                                                    <img src={"data:image/png;base64," + chart.imgStr} alt={chart.displayType} style={{ maxWidth: "100%" }} /> :
                                                                    
                                                                    chart.tableData ?
                                                                    <>
                                                                        {
                                                                            chart.fromBackend ? <>
                                                                                {
                                                                                    chart.multipleTables ? React.Children.toArray(JSON.parse(chart.tableData).map((item, index) => {
                                                                                        return <>
                                                                                            <ReportJsonTableData data={{rowNameData: chart.rowNameData[index], tableData: JSON.stringify(item), hideLastColumn: true}} />
                                                                                        </>
                                                                                    })) : <ReportJsonTableData data={chart} showOnlyTableHtml={true} />
                                                                                }
                                                                            </> :

                                                                            Array.isArray(JSON.parse(chart.tableData)) ?
                                                                            
                                                                            React.Children.toArray(JSON.parse(chart.tableData).map((dataItem, index) => {
                                                                                return <ReportJsonTableData data={{ tableData: dataItem, rowNameData: chart.rowNameData[index] }} showOnlyTableHtml={true} />
                                                                            })) :

                                                                            <ReportJsonTableData data={chart} showOnlyTableHtml={true} />
                                                                        }
                                                                    </> :
                                                                    
                                                                    chart.textData ?
                                                                    <>
                                                                        {
                                                                            React.Children.toArray(chart.data.map(dataItem => {
                                                                                return <ReportTextContent data={dataItem} />
                                                                            }))
                                                                        }
                                                                    </> :

                                                                    chart.displayType === "Text Analysis Data" ? <div className="text__Analysis__Container">
                                                                        <PieChart data={{ datasets: chart.datasets, labels: chart.labels }} />
                                                                    </div> :

                                                                    
                                                                    chart.fileData ? <>
                                                                        {
                                                                            React.Children.toArray(chart.data.map(dataItem => {
                                                                                return <ReportTextContent data={dataItem} />
                                                                            }))
                                                                        }
                                                                    </> :

                                                                    <></>
                                                                }
                                                            </div>
                                                        </> :
                                                        chart.datasets && chart.datasets.length === 0 ? <></> :
                                                        !chart.textData && chartForm[chart.chartsType](chart)
                                                    }
                                                </div>
                                            }
                                        </div>
                                    </li>
                                ))}
                            </ul>
                            <div className="rp__Main__Absolutes">
                                <div onClick={addPercent}>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" width="12px" height="12px">
                                        <path d="M6.72 5.28h4.56a.72.72 0 010 1.44H6.72v4.56a.72.72 0 01-1.44 0V6.72H.72a.72.72 0 010-1.44h4.56V.72a.72.72 0 011.44 0v4.56z"></path>
                                    </svg>
                                </div>
                                <div><span>{percent}%</span></div>
                                <div onClick={reducePercent}>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 2" width="12px" height="12px">
                                        <rect width="12" height="2" x="55" y="824" fillRule="evenodd" 
                                        rx="1" transform="translate(-55 -824)"></rect>
                                    </svg>
                                </div>
                                {/* <div style={{marginTop: "10px"}}>
                                    <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="rp__Svg__FullScreen">
                                        <path fill="#6f76a7" d="M18.061 0C19.132 0 20 .868 20 1.939v3.877a.83.83 0 11-1.662 0V1.94a.277.277 0 00-.277-.277h-3.877a.83.83 0 110-1.662h3.877zM.831 13.353a.83.83 0 01.83.83v3.878c0 .153.125.277.278.277h3.877a.83.83 0 110 1.662H1.94A1.939 1.939 0 010 18.061v-3.877a.83.83 0 01.83-.831z"></path>
                                        <path fill="#6f76a7" d="M1.552 18.448a.909.909 0 010-1.285l3.48-3.48a.91.91 0 011.286 1.285l-3.48 3.48a.909.909 0 01-1.286 0zM18.448 1.552a.91.91 0 010 1.285l-3.48 3.48a.909.909 0 11-1.286-1.285l3.48-3.48a.909.909 0 011.286 0z"></path>
                                    </svg>
                                </div> */}
                            </div>
                        </div>
                    </div>
                    {!path.includes("research/reports") && <PresentationProgressSidebar viewProgress={viewProgress} />}
                    <div className={`rp__Side ${showSlides?"":"hide"}`}>
                        <div className="rp__Side__Top">
                            <div className="rp__Side__Slide">
                                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9.73.472a5.695 5.695 0 014.54 0l9.158 3.981c.762.332.762 1.413 0 1.745l-9.158 3.98a5.695 5.695 0 01-4.54 0L.571 6.199c-.763-.332-.763-1.413 0-1.745L9.729.473z" fill="#fff"></path>
                                    <path opacity="0.6" d="M4.44 9.445L.572 11.127c-.763.332-.763 1.413 0 1.745l9.157 3.98c1.449.63 3.093.63 4.542 0l9.157-3.98c.762-.332.762-1.413 0-1.745L19.56 9.445l-4.801 2.088a6.918 6.918 0 01-5.516 0L4.44 9.445z" fill="#fff">
                                    </path><path opacity="0.3" d="M4.44 16.12L.572 17.803c-.763.332-.763 1.413 0 1.745l9.157 3.98c1.449.63 3.093.63 4.542 0l9.157-3.98c.762-.332.762-1.413 0-1.745l-3.868-1.681-4.801 2.087a6.917 6.917 0 01-5.517 0L4.44 16.121z" fill="#fff"></path>
                                </svg>
                                <span>Slides</span>
                            </div>
                            <div className="rp__Side__Close">
                                <svg xmlns="http://www.w3.org/2000/svg" 
                                viewBox="0 0 14 14" onClick={() => setShowSlides(false)}>
                                    <path fillRule="evenodd" fill="#fff"
                                    d="M8.128 7l5.639 5.639a.798.798 0 01-1.128 1.128L7 8.127l-5.639 5.64a.798.798 0 01-1.128-1.128L5.873 7 .232 1.361A.798.798 0 011.361.233L7 5.873l5.639-5.64a.798.798 0 011.128 1.128L8.127 7z">
                                    </path>
                                </svg>
                            </div>
                        </div>
                        {loading && <div className="rp__Side__Nocontent">
                            <LoadingSpinner width={"200px"} height={"200px"} />
                        </div>}
                        {!loading && <div className="rp__Side__Main">
                            <ul className="rp__Side__Pages"
                            style={{height: !path.includes("research/reports") ? "calc(100% - 60px)" : "100%"}}>
                                {pagesSnaps.map((val, idx) => (
                                    <li onClick={() => handlePageSelected(idx)}
                                    key={`pgSnaps-${idx+1}`}
                                    className={`rp__Side__Page ${selectedIdx===idx?"selected":""}`}>
                                        <div className="rp__Side__Number">{idx+1}</div>
                                        <div className="rp__Side__Img">
                                        {/* style={{background: val}}> */}
                                            <img src={val.img} alt="" />
                                        </div>
                                        <div className="rp__Side__Number"></div>
                                    </li>
                                ))}
                            </ul>
                            {!path.includes("research/reports") && <div className="rp__Side__Bottom">
                                <div className="rp__Side__Bottom__Button" 
                                onClick={loading ? () => {} : () => navigate("/client/dashboard/reports/create/preview-report/download")}>
                                    <div>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11 14" role="presentation">
                                            <path fill="#fff" d="M5.498 9.6c.24 0 .4-.08.56-.24l4.56-4.56-1.12-1.12-3.2 3.2V0h-1.6v6.88l-3.2-3.2L.378 4.8l4.56 4.56c.16.16.32.24.56.24zM0 12.4h11V14H0v-1.6z"></path>
                                        </svg>
                                        <span>DOWNLOAD</span>
                                    </div>
                                </div>
                            </div>}
                        </div>}
                    </div>
                </div>
                <Routes>
                    <Route path="download" 
                    element={<ReportModal pagesSnaps={pagesSnaps} title={reportTitle ? reportTitle : "My Report"} />} 
                    />
                </Routes>
            </div>
        </div>
    )
}

export default ReportsPresentation;