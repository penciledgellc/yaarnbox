import React, { useContext, useEffect } from "react";
import "./ProjectsComponent.css";
import { useNavigate } from "react-router-dom";
import image from "../../assets/Ellipse 4.png";
import image2 from "../../assets/Ellipse 5.png";
import { getProjectsParticipants } from "../../services/userService";
import { UserContext } from "../../context/UserContext";

const ProjectsComponent = ({ data, link, type }) => {
 console.log(data);
    const navigate = useNavigate();
    const handleNav = () => {
        console.log(link)
        navigate(link);
    }
    const NumberFormatter = Intl.NumberFormat('en', { notation: 'compact' });


    return (
        <div className="PCs_container">
            <div className="PCs_content">
                <span className="PCs_big">{data.title}</span>
                <span className="PCs_small">{data.desc}</span>
                <div className="PCs_button" onClick={() => handleNav()}>
                    {type=="user"?"Participate":"View"}
                </div>
                {type!=="user" ?
                <div className="PCs_imgs">
                {data?.projectParticipants?.slice(0,3).map(p=>(
                        <div className="PCs_absolute_img">
                        <img className={p?.participant?.image_url&&"img-border-radius"} src={p?.participant?.image_url?p?.participant?.image_url:image2} />
                        </div>
                ))}
                </div> 
                   
                      
                    :
                    <div className="PCs_points">
                        <span className="PC_points_txt">Points</span>
                        <div className="PC_points_flex">
                            <svg width="25" height="20" viewBox="0 0 33 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M24.1562 7.25V6.48438C24.1562 3.05273 18.9883 0.46875 12.125 0.46875C5.26172 0.46875 0.09375 3.05273 0.09375 6.48438V11.9531C0.09375 14.8105 3.67578 17.0801 8.84375 17.7637V18.5156C8.84375 21.9473 14.0117 24.5312 20.875 24.5312C27.7383 24.5312 32.9062 21.9473 32.9062 18.5156V13.0469C32.9062 10.2168 29.4336 7.94727 24.1562 7.25ZM30.7188 13.0469C30.7188 14.8516 26.5078 16.875 20.875 16.875C20.3691 16.875 19.8633 16.8613 19.3574 16.8203C22.3105 15.7539 24.1562 14.0039 24.1562 11.9531V9.45117C28.2441 10.0664 30.7188 11.7207 30.7188 13.0469ZM8.84375 15.5352V12.2949C9.93186 12.4348 11.0279 12.5033 12.125 12.5C13.2221 12.5033 14.3181 12.4348 15.4062 12.2949V15.5352C14.3208 15.7043 13.2236 15.7866 12.125 15.7812C11.0264 15.7866 9.92922 15.7043 8.84375 15.5352ZM21.9688 10.0254V11.9531C21.9688 13.1016 20.2734 14.332 17.5938 15.084V11.8848C19.3574 11.4609 20.8477 10.8184 21.9688 10.0254ZM12.125 2.65625C17.7578 2.65625 21.9688 4.67969 21.9688 6.48438C21.9688 8.28906 17.7578 10.3125 12.125 10.3125C6.49219 10.3125 2.28125 8.28906 2.28125 6.48438C2.28125 4.67969 6.49219 2.65625 12.125 2.65625ZM2.28125 11.9531V10.0254C3.40234 10.8184 4.89258 11.4609 6.65625 11.8848V15.084C3.97656 14.332 2.28125 13.1016 2.28125 11.9531ZM11.0312 18.5156V17.9414L12.125 17.9688C12.6628 17.9688 13.1823 17.9551 13.6836 17.9277C14.2305 18.1191 14.8047 18.2832 15.4062 18.4336V21.6465C12.7266 20.8945 11.0312 19.6641 11.0312 18.5156ZM17.5938 22.0977V18.8438C18.6817 18.9865 19.7777 19.0595 20.875 19.0625C21.9721 19.0658 23.0681 18.9973 24.1562 18.8574V22.0977C21.9811 22.4258 19.7689 22.4258 17.5938 22.0977ZM26.3438 21.6465V18.4473C28.1074 18.0234 29.5977 17.3809 30.7188 16.5879V18.5156C30.7188 19.6641 29.0234 20.8945 26.3438 21.6465Z" fill="#0076F7"/>
                            </svg>
                            <span style={{marginLeft: "10px", fontWeight: "550"}}>{data.rewardsEarned ? data.rewardsEarned : 0}</span>
                        </div>
                    </div>
                }
                {type!=="user" && <span className="PCs_small">{ data.participantsCount ? data.participantsCount : 0} participants</span>}
            </div>
        </div>
    )
}

export default ProjectsComponent;