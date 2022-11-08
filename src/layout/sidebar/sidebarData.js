import dashboard from "../../assets/dashboard.svg";
import projects from "../../assets/projects.svg";
import sync from "../../assets/sync.svg";
import analytics from "../../assets/analytics.svg";
import settings from "../../assets/setting.svg";
// import icons from "./iconsSVG";


const Data = [
    {
        text: "Dashboard", link: "/dashboard",
        img: dashboard //(active) => icons["dashboard"](active) 
    },
    {
        text: "Projects", link: "/dashboard/projects",
        img: projects //(active) => icons["projects"](active)  
    },
    {
        text: "Reports", link: "#",
        img: sync //(active) => icons["sync"](active)
    },
    {
<<<<<<< HEAD
        text: "Analytics", link: "#",
        img: trash
=======
        text: "Analytics", link: "/dashboard/analytics",
        img: analytics //(active) => icons["analytics"](active)
>>>>>>> origin/godwin-frontend-new
    },
    {
        text: "Settings", link: "/dashboard/settings",
        img: settings 
    }
]

export default Data;