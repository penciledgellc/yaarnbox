import dashboard from "../../assets/dashboard.svg";
import projects from "../../assets/projects.svg";
import sync from "../../assets/sync.svg";
import trash from "../../assets/trash.svg";
import settings from "../../assets/setting.svg";

const Data = [
    {
        text: "Dashboard", link: "/dashboard",
        img: dashboard 
    },
    {
        text: "Projects", link: "/dashboard/projects",
        img: projects
    },
    {
        text: "Sync Data", link: "#",
        img: sync
    },
    {
        text: "Analytics", link: "#",
        img: trash
    },
    {
        text: "Settings", link: "#",
        img: settings
    }
]

export default Data;