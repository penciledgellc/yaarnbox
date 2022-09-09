import dashboard from "../../assets/dashboard.svg";
import projects from "../../assets/projects.svg";
import sync from "../../assets/sync.svg";
import trash from "../../assets/trash.svg";
import settings from "../../assets/setting.svg";
// import icons from "./iconsSVG";


const Data = [
    {
        text: "Dashboard", link: "/dashboard",
        img: dashboard,
        // img1: icons["dashboard"]["active"],
        // img2: icons["dashboard"]["inactive"] 
    },
    {
        text: "Projects", link: "/dashboard/projects",
        img: projects,
        // img1: icons["projects"]["active"],
        // img2: icons["projects"]["inactive"]  
    },
    {
        text: "Sync Data", link: "#",
        img: sync
    },
    {
        text: "Trash", link: "#",
        img: trash
    },
    {
        text: "Settings", link: "/dashboard/settings",
        img: settings,
        // img1: icons["settings"]["active"],
        // img2: icons["settings"]["inactive"]  
    }
]

export default Data;