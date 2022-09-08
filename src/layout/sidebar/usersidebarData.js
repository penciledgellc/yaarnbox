import dashboard from "../../assets/dashboard.svg";
import projects from "../../assets/projects.svg";
// import sync from "../../assets/sync.svg";
import trash from "../../assets/trash.svg";
import settings from "../../assets/setting.svg";

const Data = [
    {
        text: "Dashboard", link: "/user-dashboard",
        img: dashboard 
    },
    {
        text: "Research", link: "/user-dashboard/research",
        img: projects
    },
    {
        text: "Wallet", link: "/user-dashboard/wallet",
        img: trash
    },
    {
        text: "Settings", link: "#",
        img: settings
    }
]

export default Data;