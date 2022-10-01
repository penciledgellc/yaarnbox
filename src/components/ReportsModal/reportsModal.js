import React, { useState, useEffect } from "react";
import "./reportsModal.css";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import pptxgen from "pptxgenjs";
import PDF from "../../assets/pdfMain.png";
import PPTX from "../../assets/pptxMain.png";
import Modal from "react-modal";
Modal.setAppElement("#root");

const ReportModal = ({ pagesSnaps, title }) => {

    const navigate = useNavigate();
    const [selectedId, setSelectedId] = useState(null);
    const [fullWidth, setFullWidth] = useState(window.innerWidth <= 450);
    useEffect(() => {
        const handleFullWidth = () => {
            setFullWidth(window.innerWidth <= 450);
        };
        window.addEventListener("resize", handleFullWidth);
        return () => {
            window.addEventListener("resize", handleFullWidth);
        };
    }, []);
    const styles= {
        content: {
            width: fullWidth ? "100%" : "440px",
            height: fullWidth ? "calc(100% - 80px)" : "370px",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            marginTop: fullWidth ? "38px" : "0px",
            borderRadius: fullWidth ? "0px" : "20px",
            backgroundColor: "#FFFFFF",
            boxSizing: "border-box",
            paddingTop: "0px",
            paddingBottom: "10px",
            paddingLeft: "0px",
            paddingRight: "0px",
        },
        overlay: {
            backgroundColor: "rgba(27,27,27,0.75)",
            zIndex: "31"
        }
    }

    const lists = [
        {
            img: PDF,
            text: "PDF"
        },
        {
            img: PPTX,
            text: "PPTX"
        }
    ]

    const closeModal = () => {
        navigate(-1);
    }

    const handleDownload = () => {
        if(selectedId === null || pagesSnaps.length < 1) return;
        else if(selectedId===0) {
            const pdf = new jsPDF("p", "pt", "a4");
            for(var i=0;i<pagesSnaps.length;i+=2) {
                if(i) pdf.addPage();
                let { width, height, img } = pagesSnaps[i];
                const pageWidth = pdf.internal.pageSize.getWidth();
                const pageHeight = pdf.internal.pageSize.getHeight();
                let widthRatio = pageWidth / width;
                let heightRatio = pageHeight / height;
                let ratio = widthRatio > heightRatio ? heightRatio : widthRatio;
                let docWidth = width * ratio;
                let docHeight = height * ratio;
                let marginX = (pageWidth - docWidth) / 2;
                let marginY = 20;
                pdf.setPage(i+1);
                pdf.addImage(img, "PNG", marginX, marginY, docWidth, docHeight,"alias1");

                if(pagesSnaps[i+1]) {
                    let { width, height, img } = pagesSnaps[i+1];
                    widthRatio = pageWidth / width;
                    heightRatio = pageHeight / height;
                    ratio = widthRatio > heightRatio ? heightRatio : widthRatio;
                    docWidth = width * ratio;
                    docHeight = height * ratio;
                    marginX = (pageWidth - docWidth) / 2;
                    marginY = docHeight + 20;
                    pdf.addImage(img, "PNG", marginX, marginY, docWidth, docHeight,"alias2");
                }
            }
            pdf.save((title||"My_Reports")+".pdf");
            closeModal();
        } else {
            const pptx = new pptxgen();
            for(var i=0;i<pagesSnaps.length;i++) {
                let slide = pptx.addSlide();
                slide.addImage({ 
                    data: pagesSnaps[i].img,
                    x: "10%", 
                    y: "10%", 
                    w: "80%", 
                    h: "80%",
                    sizing: {
                        type: "contain",
                        w: "80%",
                        height: "80%"
                    } 
                });
            }
            pptx.writeFile({ fileName: (title||"My_Reports")+".pptx"});
            closeModal();
        }
    }

    return (
        <Modal
        isOpen={true}
        style={styles}
        onRequestClose={closeModal}>
            <div className="reportModal">
                <div className="RM_Top">
                    <h1>Download Report as File</h1>
                </div>
                <div className="RM_Main">
                    <ul className="RM_lists">
                        {lists.map((val, idx) => (
                            <li onClick={() => setSelectedId(idx)} 
                            className={`RM_list`} key={`RM_list-${idx}`}>
                                <div className="RML_relative">
                                    <div className={`RML_relative_img ${idx===selectedId?"selected":""}`}>
                                        <img src={val.img} />
                                        <div className="RML_absolute">
                                            <svg width="28" height="28" viewBox="0 0 28 28" 
                                            fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect width="28" height="28" rx="14" fill="#2D9CDB"/>
                                                <path fillRule="evenodd" clipRule="evenodd" 
                                                d="M19.9458 8.62145L11.5925 16.6831L9.37583 14.3148C8.9675 13.9298 8.32583 13.9064 7.85916 14.2331C7.40416 14.5714 7.27583 15.1664 7.55583 15.6448L10.1808 19.9148C10.4375 20.3114 10.8808 20.5564 11.3825 20.5564C11.8608 20.5564 12.3158 20.3114 12.5725 19.9148C12.9925 19.3664 21.0075 9.81145 21.0075 9.81145C22.0575 8.73811 20.7858 7.79311 19.9458 8.60978V8.62145Z" fill="#FEFEFE"/>
                                            </svg>
                                        </div>
                                    </div>
                                    <span>{val.text}</span>
                                </div>
                            </li>
                        ))}             
                    </ul>
                </div>
                <div className="RM_Bottom">
                    <div className="RM_Button" onClick={handleDownload}
                    >Download</div>
                </div>
            </div>
        </Modal>
    )
}

export default ReportModal;