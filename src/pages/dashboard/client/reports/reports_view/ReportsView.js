import React, { useState, useRef, useEffect } from "react";
import Slider from "react-slick";
import "../../projects/projects_view/Projects.css";
import Breadcrumb from "../../../../../components/Breadcrumb/Breadcrumb";
import CustomPagination from "../../../../../components/Pagination/Pagination";
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Toggle from "../../../../../components/Toggle/Toggle";
import { yaarnBoxMaxToken } from "../../../../../context/UserContext";
import { deleteReport, getAllReports } from "../../../../../services/userService";
import { LoadingSpinner } from "../../../../../components/LoadingSpinner/Spinner";
import ReportCardComponent from "../../../../../components/reports_card_component/ReportCardComponent";
import ClientDashboardLayout from "../../../../../components/client/ClientDashboardLayout";
import { useReportsContext } from "../../../../../context/ReportsContext";
import { toast } from "react-toastify";
import useClickOutside from "../../../../../hooks/useClickOutside";
import { AiOutlineClose } from "react-icons/ai";

const ReportsView = () => {

    const { reports, setReports } = useReportsContext()
    const sliderRef = useRef(null);
    const breakDown = (arrToBreakdown) => {
        let arr = [];
        for(var i=0;i<arrToBreakdown.length;i+=6) arr.push(arrToBreakdown.slice(i, i+6))
        // console.log(arr);
        return arr;
    }
    const [currentData, setCurrentData] = useState([]);
    const [gridForm, setGridForm] = useState(true);

    const handleScroll = (startIdx) => {
        if(sliderRef.current) {
            sliderRef.current.slickGoTo(startIdx);
        }
    }
    const handleToggleFunction = () => {
        setGridForm(!gridForm);
    }
    const val = ["morning","afternoon","evening","night"]
    const [ reportsDropdown, setReportsDropdown ] = useState(false);
    const [ currentFilter, setCurrentFilter ] = useState("All");
    const reportsDropdowns = ["All", "Qualitative", "Quantitative"];
    const [ showDeleteModal, setShowDeleteModal ] = useState(false);
    const [ reportToDelete, setReportToDelete ] = useState(null);
    const deleteModalRef = useRef(null);
    const [ deleteLoading, setDeleteLoading ] = useState(false);
    
    useClickOutside(deleteModalRef, deleteLoading ? () => {} : () => handleCloseDeleteModal());
    
    const handleFilter = (value) => {
        setCurrentFilter(value);
        if(value === "All") {
            setCurrentData(breakDown(reports));
        }
        else {
            const filteredReports = reports.filter(report => report.researchType && report.researchType.toLocaleLowerCase() === value.toLocaleLowerCase());
            setCurrentData(breakDown(filteredReports));
        }
    }

    const getGreeting = () => {
        const hr = new Date().getHours();
        if(hr < 12) return 0;
        else if(hr >= 12 && hr < 17) return 1;
        else if(hr >= 17 && hr < 21) return 2;
        else return 3;
    }
    const greeting = val[getGreeting()];
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        adaptiveHeight: true
    }
    const [dataLoading, setDataLoading] = useState(false);
    const [ currentYPosition, setCurrentYPosition ] = useState(0);
    
    useEffect(() => {
        
        if (reports.length > 1) return setCurrentData(breakDown(reports));

        setDataLoading(true);
        const token = localStorage.getItem(yaarnBoxMaxToken);

        if (!token) return setDataLoading(false);

        getAllReports(token, "clients").then(res => {
            // console.log(res.data)
            setReports(res.data);
            setCurrentData(breakDown(res.data));
            setDataLoading(false);
        }).catch(err => {
            setDataLoading(false);
            toast.error(err.response ? err.response.data : err.message);
            console.log(err)
        })

    }, [])

    const showDeleteReportModal = (e, reportIdToDelete) => {
        // console.log(e.target.getBoundingClientRect())
        if (e.target.getBoundingClientRect().top > 160) setCurrentYPosition(e.target.getBoundingClientRect().top + 600);
        else setCurrentYPosition(0);
        setReportToDelete(reportIdToDelete);
        setShowDeleteModal(true);
    }

    const handleCloseDeleteModal = () => {
        setShowDeleteModal(false);
        setReportToDelete(null);
        setCurrentYPosition(0);
    }

    const handleDeleteReport = async () => {
        if (!reportToDelete) return
        
        const token = localStorage.getItem(yaarnBoxMaxToken);
        if (!token) return

        setDeleteLoading(true);

        try {
            const response = await (await deleteReport(token, reportToDelete)).data;
            const currentReports = [...reports];
            const updatedReports = currentReports.filter(report => report._id !== reportToDelete);
            
            setDeleteLoading(false);
            
            setReports(updatedReports);
            setCurrentData(breakDown(updatedReports));

            handleCloseDeleteModal();
            toast.success(response);
        } catch (error) {
            console.log(error);
            toast.error(error.response ? error.response.data : error.message);
            setDeleteLoading(false);
        }
    }

    return <>
        <ClientDashboardLayout>
        <div className={"projects_view reports"}>
            <div className="projects_view_wrapper">
                <div className="projects_view_content">
                    <div className="projects_breadcrumb">
                        <Breadcrumb clicked={"reports"} title={"Reports"} newRoute={"new-report"} />
                    </div>
                    <h1 className="big_h1">Reports</h1>
                    <span className="big_span">
                        Good {greeting}, see all your reports
                    </span>
                    <div className="projects_views">
                        {
                            dataLoading ? <LoadingSpinner width={"6rem"} height={"6rem"} /> :
                            <div className="projects_views_content">
                                <div className="PV_top">
                                    <div className="PV_top_left" onClick={() => setReportsDropdown(!reportsDropdown)}>
                                        <span>
                                            {currentFilter + " Reports"}
                                            <svg width="20px" height="20px" viewBox="0 0 24 24" 
                                            style={{transform: !reportsDropdown?"rotate(0deg)":"rotate(180deg)"}}
                                            xmlns="http://www.w3.org/2000/svg">
                                                <rect x="0" fill="none" width="24" height="24"/>
                                                <g><path d="M7 10l5 5 5-5"/></g>
                                            </svg>
                                        </span>
                                        {reportsDropdown && 
                                            <div className="projects_dropdown">
                                                {reportsDropdowns.map((val, idx) => (
                                                    <span key={idx} 
                                                    onClick={() => handleFilter(val)}>
                                                        {val}
                                                    </span>
                                                ))}
                                            </div>
                                        }
                                    </div>
                                    <div className="PV_top_right">
                                        <svg width="20" height="20" viewBox="0 0 22 22"
                                        fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 2.48148C1 2.48148 3.85714 1 11 1C18.1429 1 21 2.48148 21 2.48148L13.1429 12.1111V18.7778L8.85714 21V12.1111L1 2.48148Z" 
                                            stroke="#AAAAAA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                        <div className="toggle_div">
                                            <Toggle handleToggleFunction={handleToggleFunction} />
                                        </div>
                                    </div>
                                </div>
                                <div className="projects_ul">
                                    <Slider ref={sliderRef} {...settings}>
                                        {currentData.map((Val, Idx) => (
                                            <ul key={Idx}
                                            className={gridForm?"Projects_lists":"Projects_lists_full"}>
                                                {Val.map((val, idx) => (
                                                    <li className="Projects_list" key={idx}>
                                                        <ReportCardComponent data={val} 
                                                        link={`/client/dashboard/reports/${val._id}`} handleDeleteReport={(e, passedId) => showDeleteReportModal(e, passedId)} />
                                                    </li>
                                                ))}
                                            </ul>
                                        ))}
                                    </Slider> 
                                </div>
                            </div>
                        }
                    </div>
                    <div className="my_pagination">
                        <CustomPagination len={currentData.length} handleScroll={handleScroll} />
                    </div>
                </div>
            </div>            
            {
                showDeleteModal && <div className="scratch___Options__Overlay">
                    <div className="scratch__Options__Container" ref={deleteModalRef} style={{ top: currentYPosition !== 0 ? `${currentYPosition}px` : '50%'}}>
                        <AiOutlineClose className="close__Icon" onClick={deleteLoading ? () => {} : () => handleCloseDeleteModal()} />
                        <span className="report_big_txt">Delete Report</span>
                        <span className="report_small_txt" style={{ whiteSpace: "nowrap"}}>Are you sure you want to delete this report?</span>
                        <div className="scratch__Confirmation__Container">
                            <span className="option confirm" onClick={deleteLoading ? () => {} : () => handleDeleteReport()}>{deleteLoading ? <LoadingSpinner /> : "Delete" }</span>
                            <span className="option cancel" onClick={deleteLoading ? () => {} : () => handleCloseDeleteModal()}>Cancel</span>
                        </div>
                    </div>
                </div>
            }
        </div>
        </ClientDashboardLayout>
    </>
}

export default ReportsView;