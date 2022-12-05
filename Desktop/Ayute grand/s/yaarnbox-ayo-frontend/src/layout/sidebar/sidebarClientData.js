import dashboard from "../../assets/dashboard.svg";
import projects from "../../assets/projects.svg";
import sync from "../../assets/sync.svg";
import analytics from "../../assets/analytics.svg";
import settings from "../../assets/setting.svg";
import svgs from "../../assets/SVGs";
import transcribe from "../../assets/transcribe.svg";
// import icons from "./iconsSVG";


const Data = [
    {
        text: "Dashboard", link: "/client/dashboard",
        img: dashboard 
    },
    {
        text: "Projects", link: "/client/dashboard/projects",
        img: projects
    },
    {
        text: "Reports", link: "/client/dashboard/reports",
        img: sync
    },
    {
        text: "Analytics", link: "/client/dashboard/analytics",
        img: analytics
    },
    {
        text:'Transcribe',link:"/client/dashboard/transcribe",
        img:transcribe
    },
    {
        text: "Settings", link: "/client/dashboard/settings",
        img: settings
    },
]

export default Data;