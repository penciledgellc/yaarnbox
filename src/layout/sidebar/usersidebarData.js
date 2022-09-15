import dashboard from "../../assets/dashboard.svg";
import projects from "../../assets/projects.svg";
// import sync from "../../assets/sync.svg";
import wallet from "../../assets/wallet.svg";
import settings from "../../assets/setting.svg";
// import icons from "./iconsSVG";


const Data = [
    {
        text: "Dashboard", link: "/user-dashboard",
        img: dashboard
        // img1: icons["dashboard"]["active"],
        // img2: icons["dashboard"]["inactive"]  
    },
    {
        text: "Research", link: "/user-dashboard/research",
        img: projects,
        // img1: icons["projects"]["active"],
        // img2: icons["projects"]["inactive"],
    },
    {
        text: "Wallet", link: "/user-dashboard/wallet",
        img: wallet,
        // img1: icons["wallet"]["active"],
        // img2: icons["wallet"]["inactive"]
    },
    {
        text: "Settings", link: "/user-dashboard/settings",
        img: settings,
        // img1: icons["settings"]["active"],
        // img2: icons["settings"]["inactive"]
    }
]

export default Data;