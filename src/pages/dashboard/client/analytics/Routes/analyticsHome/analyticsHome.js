import React, { useRef, useEffect, useState } from "react";
import "./analyticsHome.css";
import { Route, Routes, useNavigate, useSearchParams } from "react-router-dom";
import BreadCrumb from "../../../../../../components/Breadcrumb/Breadcrumb2";
import data from "./data";
import AnalyticsComponent from "../../../../../../components/AnalyticsComponent/AnalyticsComponent";
import Button from "../../../../../../components/Button/Button";
import noVal from "../../../../../../assets/man_and_woman.png";
import { yaarnBoxMaxToken } from "../../../../../../context/UserContext";
import { generateAnalyticalData, getAllProjects, getClientAnalytics, getGroupMessages } from "../../../../../../services/userService";
import { useProjectsContext } from "../../../../../../context/ProjectsContext";
import { LoadingSpinner } from "../../../../../../components/LoadingSpinner/Spinner";
import { toast } from "react-toastify";
import AnalyticDownloadModal from "../analyticDownloadModal/analyticDownloadModal";
import { saveAs } from "file-saver";

const ClientAnalyticsHome = () => {

    const navigate = useNavigate();
    const [analyticsSelected, setAnalyticsSelected] = useState(data[0]);
    const [analyticsDropdown, setAnalyticsDropdown] = useState(false);
    const [analyticsType, setAnalyticsType] = useState("surveyData");
    const [qualitativeAnalyticsType, setQualitativeAnalyticsType] = useState("heatmap");
    const [slider, setSlider] = useState(0);
    const sliderRef = useRef(null);
    const divRef = useRef(null);
    const [messages,setMessages] = useState([])
    // const [widthValue, setWidthValue] = useState(0);

    const initialArr = (inputArr) => {
        let Arr = [];
        const arr = inputArr["surveyData"];
        const chunks = window.innerWidth <= 770 ? 2 : 4;
        for(var i=0;i<arr.length;i+=chunks) {
            Arr.push(arr.slice(i, i+chunks));
        }
        return Arr;
    }
    const [analyticsArray, setAnalyticsArray] = useState([]);
    const [ qualitativeAnalyticsData, setQualitativeAnalyticsData ] = useState(null);
    
    const quantitativeRoutes = [
        {title: "surveys", dataKey: "surveyData" },
        {title: "polls", dataKey: "pollData" },
        {title: "trivias", dataKey: "triviaData" }, 
        {title: "questionnaires", dataKey: "questionnaireData"}
    ];
    const qualitativeRoutes = [
        { title: "heatmap", dataKey: "heatmap" },
        { title: "wordcloud", dataKey: "wordcloud" },
        {title:"Export Chat", dataKey:"export-chat"}]
    const updater = (arr, chunks) => {
        if(!arr) return setAnalyticsArray([]);
        let updateArr = [];
        for(var i=0;i<arr.length;i+=chunks) {
            updateArr.push(arr.slice(i, i+chunks));
        }
        setAnalyticsArray(updateArr);
    }  
    
    const settings = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        adaptiveHeight: true
    }

    //handle selection of data-type(whether surveys, trivias etc...) of current project
    const handleSelectedAnalyticsType = (val) => {
        setAnalyticsType(val);
        if ((!analyticsData) || (!analyticsData[val])) return;

        if (window.innerWidth <= 770) updater(analyticsData[val], analyticsData[val].length);
        else updater(analyticsData[val], analyticsData[val].length);
    }
    
    //handle selection of a project from dropdown
    const handleAnalyticsSelect = (idx) => {
        // setAnalyticsSelected(data[idx]);
        if (window.innerWidth <= 770) updater(data[idx][analyticsType], 2);
        else updater(data[idx][analyticsType], 4);
    }

    const handleResize = () => {
        if ((!analyticsData) || (!analyticsData[analyticsType])) return;
        return
        if (window.innerWidth <= 770) updater(analyticsData[`${analyticsType}`], analyticsData[`${analyticsType}`].length)
        else updater(analyticsData[`${analyticsType}`], analyticsData[`${analyticsType}`].length);
    }

    useEffect(() => {
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    

    const handleRightMove = () => {
        const nextSlide = slider+1;
        if(nextSlide < analyticsArray.length) {
            setSlider(nextSlide);
        }
    }

    const handleLeftMove = () => {
        const prevSlide = slider-1;
        if(prevSlide >= 0) {
            setSlider(prevSlide);
        }
    }

    const getWidth = (slideDiv, size) => {
        // const ele = document.getElementById("main-div");
        // if(divRef.current) {
            // console.log(ele.clientWidth);
            // if(slideDiv) return `${(ele.clientWidth)}px`;
            // else return `${100/size}%`
            if(!slideDiv) return `${size * (100)}%`;
            else return `${slider * (100/size)}%`
        // }
    }
    const handleButtonClick = () => {
        // navigate()
        return navigate(`/client/dashboard/reports/create/?selectedProject=${currentProjectSelected._id}&projectType=${currentProjectSelected.researchType}`);
    }

    const handleQualitativeRouteClick = (route) => {
        setQualitativeAnalyticsType(route);
    }

    const { projects, setProjects } = useProjectsContext();
    const [ currentProjectSelected, setCurrentProjectSelected ] = useState(null);
    const [ analyticsDataLoading, setAnalyticsDataLoading] = useState(true);
    const [ analyticsData, setAnalyticsData ] = useState(null);
    const [ params, setParams ] = useSearchParams();
    const [ dataForCsv, setDataForCsv ] = useState(null);
    const [ headersForCsv, setHeadersForCsv ] = useState(null);
    const [ analyticToDownload, setAnalyticToDownload ] = useState(null);

    useEffect(() => {
        if (currentProjectSelected) return
        
        const passedProjectId = params.get('projectId');
        
        if (passedProjectId) {
            const foundProject = projects.find(project => project._id === passedProjectId);
            
            if (!foundProject) return setCurrentProjectSelected(projects[0]);

            setCurrentProjectSelected(foundProject);
            return
        }
        setCurrentProjectSelected(projects[0]);
    }, [params, projects, currentProjectSelected])

    useEffect(() => {

        if (projects.length > 1) return;

        const token = localStorage.getItem(yaarnBoxMaxToken);

        if (!token) return;

        getAllProjects(token, "clients").then(res => {
            setProjects(res.data);
            
            const passedProjectId = params.get('projectId');
            
            if (passedProjectId) {
                const foundProject = res.data.find(project => project._id === passedProjectId);
                
                if (!foundProject) return setCurrentProjectSelected(res.data[0]);

                return setCurrentProjectSelected(foundProject);
            }

            setCurrentProjectSelected(res.data[0]);
        }).catch(err => {
            console.log(err)
        })
        
    }, [])

    //grabbing group messages from server
    useEffect(() => {

        if (!currentProjectSelected) return setAnalyticsDataLoading(false);

        const token = localStorage.getItem(yaarnBoxMaxToken);
        if (!token) return setAnalyticsDataLoading(false);

        setAnalyticsDataLoading(true);
        
        if (currentProjectSelected.researchType === "qualitative") {
            
            getGroupMessages(token, currentProjectSelected._id).then(async (res) => {
                const messages = res.data;
                setMessages(messages)

                if (messages.length < 1) return setAnalyticsDataLoading(false);

                let messageContents = messages.map(messageItem => {
                    const messageContentsSplitByWords = messageItem.content.split(" ")
                    return messageContentsSplitByWords.map(word => {
                        return word
                    });
                }).flat().join("\n")
                let newFormData = new FormData();
                let testFileBlob = new Blob([messageContents], { type: "text/plain:charset=utf-8" });
                
                const dataFile = new File([testFileBlob], 'data.txt', { type: testFileBlob.type });
                
                newFormData.append("file", dataFile);
                newFormData.append("single_wordcloud_image", true)

                try {
                    const wordcloudImg = await (await generateAnalyticalData("wordcloud", newFormData)).data.images[0]?.image;
                    const heatmapImg = await (await generateAnalyticalData("heatmap", newFormData)).data.image;
    
                    let qualitativeData = {
                        heatmap: heatmapImg,
                        wordcloud: wordcloudImg,
                    }
                    
                    setQualitativeAnalyticsData(qualitativeData);
                    setAnalyticsDataLoading(false);

                } catch (err) {
                    console.log(err);
                    setAnalyticsDataLoading(false);
                }

            }).catch(error => {
                console.log(error);
                setAnalyticsDataLoading(false);
                toast.info("There are no sessions yet for this project.");
            })

            return
        }

        getClientAnalytics(token, "clients", currentProjectSelected._id).then(res => {
            console.log(res.data)
            setAnalyticsDataLoading(false);
            setAnalyticsData(res.data)
            updater(res.data[`${analyticsType}`], res.data[`${analyticsType}`].length);
        }).catch(err => {
            console.log(err);
            setAnalyticsDataLoading(false);
            toast.error(err.response.data ? err.response.data : err.message);
        })

    }, [currentProjectSelected])

    const handleProjectSelection = (selection) => {
        setCurrentProjectSelected(selection);
        setAnalyticsDropdown(false);
    }

    const handleExportAnalyticItem = (currentAnalyticData) => {
        setAnalyticToDownload(currentAnalyticData);

        const headers = currentAnalyticData.chartData.map(element => {
            if (element.textType) return { label: element.question, key: element.question }
            if (element.uploadType) return { label: element.question, key: element.question }
            if (element.labels && element.datasets[0]) return { label: element.datasets[0].label, key: element.datasets[0].label }
            return {}
        });
        setHeadersForCsv(headers);

        const data = currentAnalyticData.chartData.map(element => {
            if (element.textType) {
                return element.answers.map((answer, index) => { 
                    return { [element.question]: answer, answersCount: element.answers.length, row: index } 
                })
            }
            if (element.uploadType) {
                return element.answers.map((answer, index) => { 
                    return { [element.question]: answer.fileUrl, answersCount: element.answers.length, row: index } 
                })
            }
            if (element.labels && element.datasets[0]) {
                return element.datasets[0].data.map((dataItem, index) => { 
                    return { [element.datasets[0].label]: element.labels[index], answersCount: element.datasets[0].data.length, row: index } 
                })
            }
            return {}
        }).flat();

        const totalNumOfAnswers = Math.max(...data.map(o => o.answersCount));
        const formattedData = [];
        
        for (let i = 0; i < totalNumOfAnswers; i++) {
            const matchingDataRow = data.filter(elem => elem.row === i);
            const dataRowObject = Object.assign({}, ...matchingDataRow);
            
            delete dataRowObject.answersCount;
            delete dataRowObject.row;
            
            formattedData.push(dataRowObject)
        }

        setDataForCsv(formattedData);

        navigate("/client/dashboard/analytics/download");
    }

    const handleChatExport = () =>{
        if(messages.length===0) return;
        const data = []
        messages.map(message=>{
            data.push(`${message.name}:${message.content}\n`)
        })
        const file = new Blob([data.join('')],{type:"text/plain;charset=utf-8"});
        const url = URL.createObjectURL(file);
        saveAs(url,"chats.txt")
           }

    return (
        <div className="analyticsHome">
            <div className="analyticsHome_wrapper">
                <div className="analyticsHome_content">
                    <div className="analyticsHome_breadcrumb">
                        <BreadCrumb lists={["Analytics"]} />
                    </div>
                    <h1>Analytics</h1>
                    <span className="analyticsHome_big" style={{marginTop: "5px"}}>
                        Mine and visualize your data across all data sources
                    </span>
                    <div className="analyticsHome_main">
                        <div className="analyticsHome_main_content">
                            <div className="analyticsHome_main_top">
                                <div className="analytics_Name">
                                    <div className="analytics_name">
                                        <h1>{currentProjectSelected ? currentProjectSelected.title : ""}</h1>
                                        <div className="analyticsDropdown_toggler"
                                        onClick={() => setAnalyticsDropdown(!analyticsDropdown)}>
                                            <svg width="14" height="8" viewBox="0 0 14 8" 
                                            style={{transform: `rotate(${!analyticsDropdown?"180deg":"0deg"})`}}
                                            fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M1 7L7 1L13 7" stroke="#0060FF" 
                                                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg>
                                        </div>
                                    </div>
                                    {analyticsDropdown &&
                                        <div className="analytics_absolute_dropdown"
                                        onMouseLeave={() => setAnalyticsDropdown(false)}>
                                            {projects.map((val, idx) => (
                                                <div className="analytics_dropdown_list"
                                                key={`analytics-${idx}`}
                                                onClick={() => handleProjectSelection(val)}
                                                >{val.title}</div>
                                            ))}
                                        </div>
                                    }
                                </div>
                            </div>

                            
                            {
                                !currentProjectSelected ? <></> :

                                currentProjectSelected.researchType === "qualitative" ?
                                
                                <div className="analytics_routes_div qual__Type">
                                    <>
                                    {
                                        React.Children.toArray(qualitativeRoutes.map(route => {
                                            return <div className="analytics_routes" onClick={() => handleQualitativeRouteClick(route.dataKey)}
                                            style={{
                                                background: qualitativeAnalyticsType === route.dataKey ? "#DDE9F6" : "#F9F9F9", 
                                                color: qualitativeAnalyticsType === route.dataKey ? "#0076F7" : "#7D8083"
                                            }}>
                                                {route.title}
                                            </div>
                                        }))
                                    }
                                    </>
                                </div> :

                                <div className="analytics_routes_div">
                                    <>
                                    {
                                        quantitativeRoutes.map((val, idx) => (
                                            <div className="analytics_routes" 
                                            key={`analytics-routes-${idx}`}
                                            onClick={() => handleSelectedAnalyticsType(val.dataKey)}
                                            style={{
                                                background: analyticsType===val.dataKey ? "#DDE9F6" : "#F9F9F9", 
                                                color: analyticsType===val.dataKey ? "#0076F7" : "#7D8083"
                                            }}>
                                                {val.title}
                                            </div>
                                        ))
                                    }
                                    </> 
                                </div>
                            }

                            {
                                analyticsDataLoading ? <LoadingSpinner width={'6rem'} height={'6rem'} /> :
                                <div className="analyticsHome_Main_display">
                                    {
                                        currentProjectSelected && currentProjectSelected.researchType === "qualitative" ? <>
                                        
                                        {
                                            !qualitativeAnalyticsData ? <div className="AMD_no_content">
                                                <div className="AMD_no_content_div">
<img src={noVal} alt="" />
                                                    <span>{`No ${qualitativeAnalyticsType} report to display`}</span>
                                                </div>
                                            </div> : <div className="qual_AMD_Content">
                                            {qualitativeAnalyticsType==="export-chat"? 
                                            <div className="btn-export-chat">
                                            <button disabled={messages.length===0?true:false} onClick={handleChatExport}>
                                            Download Chat
                                            </button> 
                                            </div>
                                           :  <img src={"data:image/png;base64," + qualitativeAnalyticsData[qualitativeAnalyticsType]} alt={qualitativeAnalyticsType} />}
                                            </div>
                                        }
                                        </> : <>
                                        
                                        {analyticsArray.length === 0 && <div className="AMD_no_content">
                                            <div className="AMD_no_content_div">
                                                <img src={noVal} alt="" />
                                                <span>{`No ${quantitativeRoutes.find(route => route.dataKey === analyticsType).title} report to display`}</span>
                                            </div>
                                        </div>}
                                        
                                        {analyticsArray.length > 0 && <div className="AMD_content" ref={divRef} >
                                            {slider > 0 &&
                                                <div className="AMD_absolute_arrow left"
                                                onClick={handleLeftMove}>
                                                    <svg width="14" height="8" viewBox="0 0 14 8" 
                                                    style={{transform: `rotate(-90deg)`}}
                                                    fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1 7L7 1L13 7" stroke="#0060FF" 
                                                        strokeWidth="2" strokeLinecap="round" 
                                                        strokeLinejoin="round"/>
                                                    </svg>
                                                </div>
                                            }
                                            <div className="AMD_content_main"
                                            style={{
                                                width: getWidth(0, analyticsArray.length),
                                                transform: `translateX(-${getWidth(1, analyticsArray.length)})`
                                            }}>
                                                {/* <div className="AMD_li_title">
                                                    <span>
                                                        {`${analyticsArray[0] ? analyticsArray[0][0].title : ''}`}
                                                    </span>
                                                </div> */}
                                                {analyticsArray.map((Val, Idx) => (
                                                    <ul className="AMD_ul" 
                                                    key={`analytics_slides${Idx}`}
                                                    id={`analytics_slide-${Idx}`}
                                                    style={{width: `${100/analyticsArray.length}%`}}>
                                                        {React.Children.toArray(Val.map((val, idx) => (
                                                            val.chartData ? <>
                                                                {
                                                                    val.chartData.length === 0 ? <>
                                                                        <AnalyticsComponent
                                                                            data={val.chartData}
                                                                            type={quantitativeRoutes.find(route => route.dataKey === analyticsType).title}
                                                                        />
                                                                    </> :
                                                                    <>
                                                                    <div className="AMD_li_title">
                                                                        <span>
                                                                            {`${val.title ? val.title : ''}`}
                                                                        </span>
                                                                        <span className="export__Analytic__Item" onClick={() => handleExportAnalyticItem(val)}>Export</span>
                                                                    </div>
                                                                    {
                                                                    React.Children.toArray(val.chartData.map(chartData => {
                                                                        return <>
                                                                        {
                                                                            chartData.textType ?
                                                                            <li className="AMD_li_text">
                                                                                <p className="question__Text">{chartData.question}</p>
                                                                                <p className="answer__Count">{chartData.answers.length} {chartData.answers.length > 1 ? 'responses' : 'response'}</p>
                                                                                <div className="answers__Container">
                                                                                    {
                                                                                        React.Children.toArray(chartData.answers.map(answer => {
                                                                                            return <p>{answer}</p>
                                                                                        }))
                                                                                    }
                                                                                </div>
                                                                            </li> :
                                                                            chartData.uploadType ? <li className="AMD_li_text upload">
                                                                                <p className="question__Text">{chartData.question}</p>
                                                                                <p className="answer__Count">{chartData.answers.length} {chartData.answers.length > 1 ? 'responses' : 'response'}</p>
                                                                                <div className="answers__Container">
                                                                                    
                                                                                    {
                                                                                        React.Children.toArray(chartData.answers.map(answer => {
                                                                                            if (answer.typeOfFile === "image") return <img src={answer.fileUrl} alt="" />
                                                                                            if (answer.typeOfFile === "audio") return <audio controls>
                                                                                                <source src={answer.fileUrl} type={`audio/mp4`}></source>
                                                                                            </audio>
                                                                                            if (answer.typeOfFile === "video") return <video width={"320"} height={"240"} controls>
                                                                                                <source src={answer.fileUrl} type={`video/mp4`}></source>
                                                                                            </video>
                                                                                            
                                                                                            return <></>
                                                                                        }))
                                                                                    }
                                                                                </div>
                                                                            </li> :
                                                                            <li className="AMD_li">
                                                                                <AnalyticsComponent
                                                                                    data={chartData}
                                                                                    type={quantitativeRoutes.find(route => route.dataKey === analyticsType).title}
                                                                                />
                                                                            </li>
                                                                        }
                                                                        </>
                                                                    }))
                                                                    }
                                                                    </>
                                                                }
                                                            </> :
                                                            <li className="AMD_li">
                                                                {/* <span>
                                                                    {`${analyticsType.slice(0, analyticsType.length-1)} ${(analyticsArray[0].length*Idx)+1+idx}`}
                                                                </span> */}
                                                                <AnalyticsComponent
                                                                    data={val}
                                                                    type={quantitativeRoutes.find(route => route.dataKey === analyticsType).title}
                                                                />
                                                            </li>
                                                        )))}
                                                    </ul>
                                                ))}
                                            </div>
                                            {slider < analyticsArray.length-1 &&
                                                <div className="AMD_absolute_arrow right" 
                                                onClick={handleRightMove}>
                                                    <svg width="14" height="8" viewBox="0 0 14 8" 
                                                    style={{transform: `rotate(90deg)`}}
                                                    fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1 7L7 1L13 7" stroke="#0060FF" 
                                                        strokeWidth="2" strokeLinecap="round" 
                                                        strokeLinejoin="round"/>
                                                    </svg>
                                                </div>
                                            }
                                        </div>}
                                        </>
                                    }
                                </div>
                            }
                        </div>
                    </div>
                  {  qualitativeAnalyticsType !== "export-chat"&& <div className="create_report_container">
                        <div className="create_report_div">
                            <Button 
                            text={"Create report"}
                            handleButtonClick={handleButtonClick}
                            />
                        </div>
                    </div>}
                </div>
            </div>
            
            <Routes>
                <Route path="download" element={<AnalyticDownloadModal data={dataForCsv} title={analyticToDownload ? analyticToDownload.title : "Analytics"} headersData={headersForCsv} />} />
            </Routes>
        </div>
    )
}

export default ClientAnalyticsHome;