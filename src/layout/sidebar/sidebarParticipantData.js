import dashboard from "../../assets/dashboard.svg";
import projects from "../../assets/projects.svg";
import sync from "../../assets/sync.svg";
import analytics from "../../assets/analytics.svg";
import settings from "../../assets/setting.svg";

const Data = [
    {
        text: "Dashboard", link: "participant/dashboard",
        img: dashboard 
    },
    {
        text: "Projects", link: "participant/dashboard/projects",
        img: projects
    },
    {
        text: "Sync Data", link: "#",
        img: sync
    },
    {
        text: "Analytics", link: "#",
        img: analytics
    },
    {
        text: "Settings", link: "participant/dashboard/settings",
        img: settings
    }
]

export default Data;