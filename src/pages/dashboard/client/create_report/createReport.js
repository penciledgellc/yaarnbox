import React, { useState, useRef } from "react";
import "./createReport.css";
import "../../projects/projects.css";
import Breadcrumb from "../../../../components/Breadcrumb/Breadcrumb";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Button from "../../../../components/Button/Button";
import ReportsProgressSidebar from "../../../../layout/progress_sidebar/reportProgress";
import CreateReport1 from "./reportPages/Page1/Page1";
import CreateReport2 from "./reportPages/Page2/Page2";
import CreateReport3 from "./reportPages/Page3/Page3";
import ClientDashboardLayout from "../../../../components/client/ClientDashboardLayout";
import { toast } from "react-toastify";
import { convertFile, generateAnalyticalData, generateTextAnalyticalData, getClientAnalytics, getGroupMessages } from "../../../../services/userService";
import { yaarnBoxMaxToken } from "../../../../context/UserContext";
import { LoadingSpinner } from "../../../../components/LoadingSpinner/Spinner";
import CreateQualitativeReportPage2 from "./reportPages/QualitativePage2/QualitativePage2";
import * as d3 from "d3";
import * as XLSX from "xlsx"


const CreateReport = ({ full }) => {
    
    const path = window.location.pathname;
    const navigate = useNavigate();
    //createData is the entire data created
    //this is one you can send to backend after last route
    //last route being invite page
    const [createData, setCreateData] = useState({});
    const [nextRoute, setNextRoute] = useState("/client/dashboard/reports/create/");
    const updateCreateData = (name, value) => {
        setCreateData({
            ...createData,
            [name]: value
        })
    }
    const [viewProgress, setViewProgress] = useState(true);
    const [ analyticsData, setAnalyticsData ] = useState(null);
    const [ dataLoading, setDataLoading ] = useState(false);

    const toggleProgressView = () => {
        setViewProgress(!viewProgress);
    }
    const updateNextRoute = (val) => {
        setNextRoute(val);
    }

    const getBackwardLink = () => {
        if(path.includes("presentation")) return "/client/dashboard/reports/create/";
        else if(path.includes("success")) return "/client/dashboard/reports/create/share";
        else if(path.includes("share")) return "/client/dashboard/reports/create/preview-report";
        else return "/client/dashboard/reports/";
    }
    const handleBack = () => {
        const backPath = getBackwardLink();
        navigate(backPath);
    }
    const handleButtonClick = async () => {
        // const forwardPath = getForwardLink();
        const forwardPath = nextRoute;

        if (dataLoading) return;

        const token = localStorage.getItem(yaarnBoxMaxToken);

        if (!token) return

        switch (forwardPath) {
            case "/client/dashboard/reports/create/presentation":
                if (!createData.title) return toast.info("Please enter a title for your report");
                if ((!createData.projectSelected) && (!createData.uploadedFileData)) return toast.info("Please select a research project or upload a file");
                
                setDataLoading(true);

                if (createData.uploadedFileData) {
                    updateCreateData("fileUploaded", true);

                    const uploadedFileName = createData.uploadedFileData.name.replaceAll(" ", "");
                    const reader = new FileReader();
                    const dataFormat = {
                        surveyData: [],
                        questionnaireData: [],
                        pollData: [],
                        triviaData: [],
                    }

                    const extractAndFormatData = (dataTitle, columnsData, answersData) => {
                        const dataObj = {
                            title: dataTitle,
                            chartData: []
                        }

                        columnsData.forEach(column => {
                            const chartDataObj = {
                                labels: [],
                                datasets: [],
                            }

                            const datasetObj = {
                                label: "", // column name
                                data: []
                            }

                            let allAnswers = answersData.map(dataItem => dataItem[column] );
                            const uniqueAnswers = [ ...new Set(allAnswers) ];

                            chartDataObj.labels = uniqueAnswers;

                            let totalCountOfAnswers = allAnswers.reduce((answer, label) => {
                                const currCount = answer[label] ?? 0;
                                return { ...answer, [label]: currCount + 1, };
                            }, {});

                            datasetObj.label = column;
                            datasetObj.data = Object.values(totalCountOfAnswers);

                            chartDataObj.datasets.push(datasetObj);
                            dataObj.chartData.push(chartDataObj);
                        });
                        return dataObj;
                    }
                    
                    // CSV
                    if (uploadedFileName.split(".")[1].toLocaleLowerCase() === "csv"){
                        reader.readAsDataURL(createData.uploadedFileData);

                        reader.onload = () => {
                            d3.csv(reader.result).then(res => {
                                const dataValues = res.slice(0, -1);
                                
                                const extractedDataObj = extractAndFormatData(createData.uploadedFileData.name, res.columns, dataValues);
                                dataFormat.surveyData.push(extractedDataObj);
                                
                                setAnalyticsData(dataFormat);
                                setDataLoading(false);
                                return navigate(forwardPath);
                            }).catch(err => {
                                console.log(err);
                                setDataLoading(false);
                                return toast.error("An error occurred while trying to read your file.");
                            })
                        }

                        reader.onerror = () => {
                            console.log(reader.error);
                            setDataLoading(false);
                            return toast.error("An error occurred while trying to read your file.");
                        }
                    }

                    // XLSX
                    if (uploadedFileName.split(".")[1].toLocaleLowerCase() === "xlsx"){
                        reader.readAsBinaryString(createData.uploadedFileData);
                        reader.onload = () => {
                            const excelData = XLSX.read(reader.result, { type: "binary" });
                            
                            excelData.SheetNames.forEach(sheetName => {
                                const sheet = excelData.Sheets[sheetName];
                                const jsonData = XLSX.utils.sheet_to_json(sheet);
                                const columns = Object.keys(Object.assign({}, ...jsonData));

                                const extractedDataObj = extractAndFormatData(sheetName, columns, jsonData);
                                
                                dataFormat.surveyData.push(extractedDataObj);
                            });

                            setAnalyticsData(dataFormat);
                            setDataLoading(false);
                            return navigate(forwardPath);
                        }
                        reader.onerror = () => {
                            console.log(reader.error);
                            setDataLoading(false);
                            return toast.error("An error occurred while trying to read your file.");
                        }
                        
                    }

                    // SPSS
                    if (uploadedFileName.split(".")[1].toLocaleLowerCase() === "sav"){
                        let newFormData = new FormData();
                        newFormData.append("file", createData.uploadedFileData);
                        
                        // converting the spss file to a csv 
                        let response
                        try {
                            response = await convertFile("csv", newFormData);
                        } catch (err) {
                            setDataLoading(false)
                        }
                        const responseData = await response.data
                        const reponseType = await response.headers["content-type"]
                        
                        // creating a new blob and file of the converted file gotten back above
                        const responseBlob = new Blob([responseData], { type: reponseType })
                        const convertedDataFile = new File([responseBlob], 'data.csv', { type: responseBlob.type });
                        
                        reader.readAsDataURL(convertedDataFile);
                        reader.onload = () => {
                            d3.csv(reader.result).then(res => {
                                
                                const dataValues = res.slice(0, -1);
                                
                                const extractedDataObj = extractAndFormatData(createData.uploadedFileData.name, res.columns, dataValues);
                                dataFormat.surveyData.push(extractedDataObj);
                                
                                setAnalyticsData(dataFormat);
                                setDataLoading(false);
                                return navigate(forwardPath);

                            }).catch(err => {
                                console.log(err)
                                setDataLoading(false);
                                return toast.error("An error occurred while trying to read your file.");
                            })
                        }
                        reader.onerror = () => {
                            console.log(reader.error);
                            setDataLoading(false);
                            return toast.error("An error occurred while trying to read your file.");
                        }   
                    }
                    return
                }

                updateCreateData("fileUploaded", null);

                getClientAnalytics(token, "clients", createData.projectSelected._id).then(res => {
                    setAnalyticsData(res.data);
                    setDataLoading(false);
                    navigate(forwardPath);
                }).catch(err => {
                    console.log(err)
                    setDataLoading(false);
                    toast.error(err.response.data ? err.response.data : err.message);
                })

                break;
            case "/client/dashboard/reports/create/qual-presentation":
                if (!createData.title) return toast.info("Please enter a title for your report");
                if ((!createData.projectSelected) && (!createData.uploadedFileData)) return toast.info("Please select a research project or upload a file");
                
                setDataLoading(true);

                if (createData.projectSelected)  {
                    
                    let messages;

                    try {

                        messages = await (await getGroupMessages(token, createData.projectSelected._id)).data;

                    } catch (error) {
                        console.log(error);
                        toast.info("There are no sessions yet for this project.");
                        return setDataLoading(false);
                    }

                    try {
                        
                        if (messages.length < 1) {
                            toast.info("There are no messages available in this project to analyze.");
                            return setDataLoading(false);
                        }
                        
                        let messageContents = messages.map(messageItem => {
                            const messageContentsSplitByWords = messageItem.content.split(" ")
                            return messageContentsSplitByWords.map(word => {
                                return word
                            });
                        }).flat().join("\n");
                        let textAnalysisMessageContents = messages.map(messageItem => messageItem.content).flat().join("\n");
                        
                        let newFormData = new FormData();
                        let testFileBlob = new Blob([messageContents], { type: "text/plain:charset=utf-8" });
                        
                        const dataFile = new File([testFileBlob], 'data.txt', { type: testFileBlob.type });
                        
                        newFormData.append("file", dataFile);
                        if (createData.ignoredWords) createData.ignoredWords.forEach(word => newFormData.append("ignored_words[]", word));

                        const wordcloudImgs = await (await generateAnalyticalData("wordcloud", newFormData)).data.images;
                        const heatmapImg = await (await generateAnalyticalData("heatmap", newFormData)).data.image;
                        const textAnalysisData = await (await generateTextAnalyticalData(textAnalysisMessageContents)).data;

                        updateCreateData("generatedData", {
                            wordcloud: wordcloudImgs,
                            heatmap: heatmapImg,
                            textanalysisdata: textAnalysisData,
                        });

                        setDataLoading(false);
                        navigate(forwardPath);

                    } catch (error) {
                        console.log(error);
                        toast.error("Sorry, an error occured while trying to generate your report.");
                        return setDataLoading(false);
                    }
                    
                }

                if (createData.uploadedFileData) {

                    try {

                        if (createData.ignoredWords) createData.ignoredWords.forEach(word => createData.uploadedFileData.append("ignored_words[]", word));
                        const wordcloudImgs = await (await generateAnalyticalData("wordcloud", createData.uploadedFileData)).data.images;
                        const heatmapImg = await (await generateAnalyticalData("heatmap", createData.uploadedFileData)).data.image;

                        updateCreateData("generatedData", {
                            wordcloud: wordcloudImgs,
                            heatmap: heatmapImg,
                        });

                        setDataLoading(false);
                        navigate(forwardPath);

                    } catch (error) {
                        console.log(error);
                        toast.error("Sorry, an error occured while trying to generate your report.");
                        setDataLoading(false);
                    }
                }
                
                break;
            case "/client/dashboard/reports/create/preview-report":
                if (!createData.presentationData) return toast.info("You haven't selected any chart yet")
                
                navigate(forwardPath, {
                    state: {data: createData.presentationData, reportTitle: createData.title, researchType: createData.researchType}
                });
                
                break
            default:
                console.log("not done yet");
                navigate(forwardPath);
                break;
        }
    }
    
       
    return (
        <ClientDashboardLayout>
        <div className={`createReport${full?"":"_full"}`}>
            <div className={`createReport_container ${viewProgress?"":"block"}`}>
            <div className={`createReport_wrapper${viewProgress?"":"_full"}`}>
                <div className="createReport_content">
                    <Breadcrumb title={"Reports"} clicked={"new"} />
                    <h1 className="big_h1">Create new report</h1>
                    <span className="big_span">
                        Transform your data into powerful presentation
                    </span>
                    <div className="report_container">
                        <Routes>
                            <Route 
                                path="/" 
                                element={
                                    <CreateReport1
                                    createData={createData}
                                    updateCreateData={updateCreateData}
                                    updateNextRoute={updateNextRoute} 
                                    setCreateData={setCreateData}
                                    />
                                } 
                            />
                            <Route 
                                path="/presentation" 
                                element={
                                    <CreateReport2
                                    title={createData.title}
                                    chartData={analyticsData}
                                    setCreateData={setCreateData}
                                    updateCreateData={updateCreateData} 
                                    updateNextRoute={updateNextRoute} 
                                    fileUploaded={createData.fileUploaded}
                                    />
                                } 
                            />
                            <Route
                                path="/qual-presentation"
                                element={
                                    <CreateQualitativeReportPage2
                                        title={createData.title}
                                        reportData={createData.generatedData}
                                        updateCreateData={updateCreateData}
                                        updateNextRoute={updateNextRoute}
                                    />
                                }
                            />
                            <Route 
                                path="/share/:id" 
                                element={
                                    <CreateReport3
                                    title={createData.title}
                                    updateCreateData={updateCreateData} 
                                    updateNextRoute={updateNextRoute} 
                                    />
                                } 
                            />
                            {/* <Route 
                                path="/success" 
                                element={
                                    <CreateSuccess 
                                    updateCreateData={updateCreateData} 
                                    updateNextRoute={updateNextRoute} 
                                    />
                                } 
                            /> */}
                        </Routes>
                    </div>
                    <div className="createReport_base">
                               {<div className="createReport_base_content">
                                    <div className="createReport_back">
                                        <svg width="50" height="50" viewBox="0 0 66 66" fill="none" 
                                        xmlns="http://www.w3.org/2000/svg" 
                                        onClick={() => handleBack()}>
                                            <path d="M33 0.999997C50.6747 0.999996 65 15.3253 65 33C65 50.6747 50.6747 65 33 65C15.3253 65 1 50.6747 1 33C1 15.3253 15.3253 0.999999 33 0.999997Z" 
                                            stroke="#2C75D3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                            <path d="M18.7778 33L47.2223 33" stroke="#2C75D3" strokeWidth="2" strokeLinecap="round" 
                                            strokeLinejoin="round"/>
                                            <path d="M29.4445 44.1514L18.7778 33.4847L29.4445 22.8181" stroke="#2C75D3" 
                                            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </div>
                                    <div className="createReport_base_button">
                                        <Button 
                                        text={dataLoading ? <LoadingSpinner /> : path.includes("presentatition")?"Share": path.includes("share") ? "Finish" : "Start Presentation"} 
                                        handleButtonClick={handleButtonClick}
                                        />
                                    </div>
                                
                                </div> }
                    </div>
                </div>
            </div>
            <div 
            className={viewProgress ? "PSD_toggler_full" : "PSD_toggler"}
            onClick={() => setViewProgress(!viewProgress)}>
                <svg width="25" height="20" viewBox="0 0 25 20" fill="none" 
                xmlns="http://www.w3.org/2000/svg">
                    <rect width="20" height="2" fill="white"/>
                    <rect y="8" width="20" height="2" fill="white"/>
                    <rect y="16" width="20" height="2" fill="white"/>
                </svg>
            </div>
            {/* {viewProgress && */}
                <ReportsProgressSidebar viewProgress={viewProgress} />
            {/* } */}
            </div>
        </div>
        </ClientDashboardLayout>
    )
}

export default CreateReport;