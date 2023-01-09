import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import AreaChart from "../../../../../components/AreaChart";
import BarChart from "../../../../../components/BarChart";
import BreadCrumb from "../../../../../components/Breadcrumb/Breadcrumb2";
import BoxPlotChart from "../../../../../components/Charts/BoxPlot";
import FunnelChart from "../../../../../components/Charts/FunnelChart";
import StockChart from "../../../../../components/Charts/StockChart";
import SunburstChart from "../../../../../components/Charts/SunburstChart";
import SurfaceChart from "../../../../../components/Charts/SurfaceChart";
import TablesPlot from "../../../../../components/Charts/TablesPlot";
import TreemapChart from "../../../../../components/Charts/TreemapChart";
import WaterfallChart from "../../../../../components/Charts/WaterfallChart";
import ClientDashboardLayout from "../../../../../components/client/ClientDashboardLayout";
import DoughnutChart from "../../../../../components/Doughnuts";
import LineChart from "../../../../../components/LineChart";
import { LoadingSpinner } from "../../../../../components/LoadingSpinner/Spinner";
import CustomPolls from "../../../../../components/Polls/Polls";
import RadarChart from "../../../../../components/RadarChart";
import { ReportImageContent } from "../../../../../components/ReportsFileLayout/ReportImage";
import { ReportJsonTableData } from "../../../../../components/ReportsFileLayout/ReportJsonTableData";
import { ReportTextContent } from "../../../../../components/ReportsFileLayout/ReportText";
import ScatterChart from "../../../../../components/ScatterChart";
import { useReportsContext } from "../../../../../context/ReportsContext";
import { yaarnBoxMaxToken } from "../../../../../context/UserContext";
import { getAllReports } from "../../../../../services/userService";
import PieChart from "../../../../../components/PieChart";

import "./style.css";
import ReportFileContent from "../../../../../components/ReportsFileLayout/ReportFileContent/ReportFileContent";

const SingleReportView = () => {
    const { reports, setReports, setNewReport } = useReportsContext();
    const [ currentReport, setCurrentReport ] = useState(null);
    const { id } = useParams();
    const [ dataLoading, setDataLoading ] = useState(false);
    const [copy, setCopy] = useState(null);
    const [ link, setLink ] = useState("");

    useEffect(() => {
        setNewReport(null);
    }, [])
    
    useEffect(() => {
        if (reports.length > 1) return;

        setDataLoading(true);
        const token = localStorage.getItem(yaarnBoxMaxToken);

        if (!token) return setDataLoading(false);

        getAllReports(token, "clients").then(res => {
            console.log(res.data)
            setReports(res.data);
            setDataLoading(false);
        }).catch(err => {
            setDataLoading(false);
            toast.error(err.response ? err.response.data : err.message);
            console.log(err)
        })

    }, [])

    useEffect(() => {

        const foundReport = reports.find(report => report._id === id);
        if (!foundReport) return

        let updatedFormattedData = foundReport.data.map(dataItem => {
            if (dataItem.tableType){
                // CROSS TABULATION DATA
                if (dataItem.multipleTables) {
                    let currentTableData = dataItem.tableData.map(item => {
                        const [ columns, newTabularData ] = [ [...new Set(item.flatMap(Object.keys))], [] ];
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
                    dataItem.tableData = currentTableData;
                    return dataItem
                }
                
                // OTHER TABULAR DATA
                const [columns, newTabularData] = [ [...new Set(dataItem.tableData.flatMap(Object.keys))], [] ];
                for (let i = 0; i < columns.length; i++) {
                    const singleSelectedDataItems = [];
                    let [ numOfItems, newObj ] = [ dataItem.tableData.length / columns.length , {} ];
                    
                    for (let j = i; j < dataItem.tableData.length; j += numOfItems) singleSelectedDataItems.push(dataItem.tableData[j]);
                    for (let k = 0; k < singleSelectedDataItems.length; k++ ) Object.assign(newObj, singleSelectedDataItems[k]);
                    
                    newTabularData.push(newObj);
                }
                dataItem.tableData = newTabularData;
                return dataItem
            }
            return dataItem;
        })
        foundReport.data = updatedFormattedData;
        setCurrentReport(foundReport);
        setLink(window.location.origin + "/research/reports/" + foundReport._id);

    }, [id, reports])

    const handleCopy = async () => {
        if (link.length < 1) return;

        await navigator.clipboard.writeText(link);
        setCopy("Link Copied");
        setTimeout(() => {
            setCopy(null);
        }, 3000);
    }

    return <>
        <ClientDashboardLayout>
                <div className="projects_view report__Single__View">
                    <div className="projects_view_wrapper">
                        <div className="projects_view_content">
                            <div className="projects_breadcrumb">
                                <BreadCrumb lists={["Reports"]} />
                            </div>
                            {
                                dataLoading ? <LoadingSpinner width={"6rem"} height={"6rem"} /> :
                                !currentReport ? <>
                                    <span>Report not found.</span>
                                </> :
                                
                                <>
                                    <h1 className="big_h1">{currentReport.title}</h1>
                                    <span className="big_span">See your report</span>
                                    <div className="projects_views">
                                        {
                                            !currentReport.data ? <></> :
                                            <>
                                                <span className="qualview_big align__Left">Share link to your report</span>
                                                <div className="RI_div align__Left">
                                                    <div className="RI_box"
                                                    >
                                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M20 11C19.7348 11 19.4804 11.1054 19.2929 11.2929C19.1054 11.4804 19 11.7348 19 12V18C19 18.2652 18.8946 18.5196 18.7071 18.7071C18.5196 18.8946 18.2652 19 18 19H6C5.73478 19 5.48043 18.8946 5.29289 18.7071C5.10536 18.5196 5 18.2652 5 18V6C5 5.73478 5.10536 5.48043 5.29289 5.29289C5.48043 5.10536 5.73478 5 6 5H12C12.2652 5 12.5196 4.89464 12.7071 4.70711C12.8946 4.51957 13 4.26522 13 4C13 3.73478 12.8946 3.48043 12.7071 3.29289C12.5196 3.10536 12.2652 3 12 3H6C5.20435 3 4.44129 3.31607 3.87868 3.87868C3.31607 4.44129 3 5.20435 3 6V18C3 18.7956 3.31607 19.5587 3.87868 20.1213C4.44129 20.6839 5.20435 21 6 21H18C18.7956 21 19.5587 20.6839 20.1213 20.1213C20.6839 19.5587 21 18.7956 21 18V12C21 11.7348 20.8946 11.4804 20.7071 11.2929C20.5196 11.1054 20.2652 11 20 11Z" fill="black"/>
                                                            <path d="M15.9999 5H17.5799L11.2899 11.28C11.1962 11.373 11.1218 11.4836 11.071 11.6054C11.0203 11.7273 10.9941 11.858 10.9941 11.99C10.9941 12.122 11.0203 12.2527 11.071 12.3746C11.1218 12.4964 11.1962 12.607 11.2899 12.7C11.3829 12.7937 11.4935 12.8681 11.6154 12.9189C11.7372 12.9697 11.8679 12.9958 11.9999 12.9958C12.132 12.9958 12.2627 12.9697 12.3845 12.9189C12.5064 12.8681 12.617 12.7937 12.7099 12.7L18.9999 6.42V8C18.9999 8.26522 19.1053 8.51957 19.2928 8.70711C19.4804 8.89464 19.7347 9 19.9999 9C20.2652 9 20.5195 8.89464 20.707 8.70711C20.8946 8.51957 20.9999 8.26522 20.9999 8V4C20.9999 3.73478 20.8946 3.48043 20.707 3.29289C20.5195 3.10536 20.2652 3 19.9999 3H15.9999C15.7347 3 15.4804 3.10536 15.2928 3.29289C15.1053 3.48043 14.9999 3.73478 14.9999 4C14.9999 4.26522 15.1053 4.51957 15.2928 4.70711C15.4804 4.89464 15.7347 5 15.9999 5Z" fill="black"/>
                                                        </svg>
                                                        <span>{link}</span>
                                                    </div>
                                                    <div className="RI_button"
                                                    onClick={handleCopy}>
                                                        <svg width="25" height="31" viewBox="0 0 25 31" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M6.75 3.875V21.125C6.75 21.8875 7.0529 22.6188 7.59207 23.1579C8.13124 23.6971 8.8625 24 9.625 24H21.125C21.8875 24 22.6188 23.6971 23.1579 23.1579C23.6971 22.6188 24 21.8875 24 21.125V8.53538C24 8.15237 23.9234 7.77323 23.7748 7.42023C23.6262 7.06722 23.4085 6.74747 23.1346 6.47975L18.3693 1.81937C17.8322 1.2942 17.1109 1.00009 16.3597 1H9.625C8.8625 1 8.13124 1.3029 7.59207 1.84207C7.0529 2.38123 6.75 3.1125 6.75 3.875V3.875Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                            <path d="M18.25 24V26.875C18.25 27.6375 17.9471 28.3688 17.4079 28.9079C16.8688 29.4471 16.1375 29.75 15.375 29.75H3.875C3.1125 29.75 2.38123 29.4471 1.84207 28.9079C1.3029 28.3688 1 27.6375 1 26.875V11.0625C1 10.3 1.3029 9.56873 1.84207 9.02957C2.38123 8.4904 3.1125 8.1875 3.875 8.1875H6.75" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                        </svg>
                                                        <span>Copy</span>
                                                        {copy && <div className="link_copied">
                                                            <div className="link_text">{copy}</div>
                                                        </div>}
                                                    </div>
                                                </div>
                                                <ul>
                                                    {
                                                        React.Children.toArray(currentReport.data.map(dataItem => {
                                                            if (dataItem.dataType === "Doughnut") return <>
                                                                <DoughnutChart data={dataItem} addListElementWrapper={true} listElementWrapperClassName={"large__List"} />
                                                            </>
                                                            
                                                            if (dataItem.dataType === "Polls") return <li>
                                                                <CustomPolls data={dataItem} />
                                                            </li>
                                                            
                                                            if (dataItem.dataType === "Bar") return <>
                                                                <BarChart data={dataItem} addListElementWrapper={true} listElementWrapperClassName={"large__List"} />
                                                            </>
                                    
                                                            if (dataItem.dataType === "Cross Tabulation Data") return <>
                                                                {
                                                                    dataItem.multipleTables ? React.Children.toArray(dataItem.tableData.map((item, index) => {
                                                                        return <>
                                                                            <ReportJsonTableData data={{rowNameData: dataItem.rowNameData[index], tableData: JSON.stringify(item), hideLastColumn: true}} />
                                                                        </>
                                                                    })) :

                                                                    <ReportJsonTableData data={{...dataItem, tableData: JSON.stringify(dataItem.tableData), hideLastColumn: true}} />
                                                                }
                                                            </>
                                                            
                                                            if (dataItem.dataType === "Descriptive Statistics") return <>
                                                                {
                                                                    dataItem.multipleTables ? React.Children.toArray(dataItem.tableData.map((item, index) => {
                                                                        return <>
                                                                            <ReportJsonTableData data={{rowNameData: dataItem.rowNameData[index], tableData: JSON.stringify(item)}} />
                                                                        </>
                                                                    })) :

                                                                    <ReportJsonTableData data={{...dataItem, tableData: JSON.stringify(dataItem.tableData)}} />
                                                                }
                                                            </>
                                    
                                                            if (dataItem.dataType === "Word Cloud") return <>
                                                                <ReportImageContent data={{...dataItem, imgUrl: dataItem.imgStr}} />
                                                            </>
                                                            
                                                            if (dataItem.dataType === "Heat Map") return <>
                                                                <ReportImageContent data={{...dataItem, imgUrl: dataItem.imgStr}} />
                                                            </>
                                                            
                                                            if (dataItem.dataType === "Correlation") return <>
                                                                <ReportJsonTableData data={{...dataItem, tableData: JSON.stringify(dataItem.tableData)}} />
                                                            </>

                                                            if (dataItem.dataType === "Regression") return <>
                                                                <ReportJsonTableData data={{...dataItem, tableData: JSON.stringify(dataItem.tableData)}} />
                                                            </>
                                                            
                                                            if (dataItem.dataType === "Cluster Chart" ) return <>
                                                                <ReportImageContent data={{...dataItem, imgUrl: dataItem.imgStr}} />
                                                            </>
                                                            
                                                            if (dataItem.dataType === "Conjoint Chart") return <>
                                                                <ReportImageContent data={{...dataItem, imgUrl: dataItem.imgStr}} />
                                                            </>
                                    
                                                            if (dataItem.dataType === "Max Difference Chart") return <>
                                                                <ReportImageContent data={{...dataItem, imgUrl: dataItem.imgStr}} />
                                                            </>
                                                            
                                                            if (dataItem.dataType === "Text Type") return <>
                                                                <ReportTextContent data={dataItem} />
                                                            </>
                                                            
                                                            if (dataItem.dataType === "Line") return <>
                                                                <LineChart data={dataItem} addListElementWrapper={true} listElementWrapperClassName={"large__List"} />
                                                            </>

                                                            if (dataItem.dataType === "Scatter") return <>
                                                                <ScatterChart data={dataItem} addListElementWrapper={true} listElementWrapperClassName={"large__List"} />
                                                            </>

                                                            if (dataItem.dataType === "Radar") return <>
                                                                <RadarChart data={dataItem} addListElementWrapper={true} listElementWrapperClassName={"large__List"} />
                                                            </>

                                                            if (dataItem.dataType === "Area") return <>
                                                                <AreaChart data={dataItem} addListElementWrapper={true} listElementWrapperClassName={"large__List"} />
                                                            </>

                                                            if (dataItem.dataType === "Sunburst") return <>
                                                                <SunburstChart data={dataItem} addListElementWrapper={true} listElementWrapperClassName={"large__List"} />
                                                            </>

                                                            if (dataItem.dataType === "Box") return <>
                                                                <BoxPlotChart data={dataItem} addListElementWrapper={true} listElementWrapperClassName={"large__List"} />
                                                            </>

                                                            if (dataItem.dataType === "Surface") return <>
                                                                <SurfaceChart data={dataItem} addListElementWrapper={true} listElementWrapperClassName={"large__List"} />
                                                            </>

                                                            if (dataItem.dataType === "Funnel") return <>
                                                                <FunnelChart data={dataItem} addListElementWrapper={true} listElementWrapperClassName={"large__List"} />
                                                            </>

                                                            if (dataItem.dataType === "Stock") return <>
                                                                <StockChart data={dataItem} addListElementWrapper={true} listElementWrapperClassName={"large__List"} />
                                                            </>

                                                            if (dataItem.dataType === "Waterfall") return <>
                                                                <WaterfallChart data={dataItem} addListElementWrapper={true} listElementWrapperClassName={"large__List"} />
                                                            </>

                                                            if (dataItem.dataType === "Treemap") return <>
                                                                <TreemapChart data={dataItem} addListElementWrapper={true} listElementWrapperClassName={"large__List"} />
                                                            </>
                                                            
                                                            if (dataItem.dataType === "Tables") return <>
                                                                <TablesPlot data={dataItem} addListElementWrapper={true} listElementWrapperClassName={"large__List"} />
                                                            </>

                                                            if (dataItem.dataType === "Text Analysis Data") return <>
                                                                <PieChart data={dataItem} addListElementWrapper={true} listElementWrapperClassName={"large__List"}  />
                                                            </>

                                                            if (dataItem.dataType === "File Data") return <>
                                                                <ReportFileContent data={dataItem} />
                                                            </>
                                                            
                                                            return <></>
                                                        }))
                                                    }
                                                </ul>
                                            </>
                                        }
                                    </div>
                                </>
                            }
                        </div>
                    </div>
                </div>
        </ClientDashboardLayout>
    </>
}

export default SingleReportView;
