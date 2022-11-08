import React from "react";
import "./style.css";
import { useNavigate } from "react-router-dom";
import ThreeDotsIcon from "../ThreeDotsIcon/ThreeDotsIcon";

const ReportCardComponent = ({ data, link, handleDeleteReport }) => {
    const navigate = useNavigate();
    const handleNav = () => {
        console.log(link)
        navigate(link);
    }

    return (
        <div className="PCs_container">
            <div className="PCs_content">
                <ThreeDotsIcon actions={["Delete"]} handleActions={[(e) => handleDeleteReport(e, data._id)]} />
                <span className="PCs_big">{data.title}</span>
                <span className="PCs_small">{data.desc}</span>
                <div className="PCs_button" onClick={() => handleNav()}>
                    {"View"}
                </div>
                <div className="PCs_imgs">
                    {/* {
                        React.Children.toArray(data.slice(0,3).map(item=>{
                            return <div className="PCs_absolute_img">
                                <img className={ite?.participant?.image_url&&"img-border-radius"} src={p?.participant?.image_url?p?.participant?.image_url:image2} />
                            </div>
                        }))} */}
                </div>
            </div>
        </div>
    )
}

export default ReportCardComponent;