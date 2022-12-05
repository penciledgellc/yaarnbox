import dashboard from "../../assets/dashboard.svg";
import settings from "../../assets/setting.svg";
import adminIcons from "../../assets/admin-icons"

const adminDashboardRoute="/pc/admin/dashboard"

const Data = [
    {
        text: "Dashboard", link: `${adminDashboardRoute}`,
        img: dashboard 
    },
    {
text:"Clients",link:`${adminDashboardRoute}/view-clients`,
img:adminIcons.clientColored
    },
    {
text:"Participants",link:`${adminDashboardRoute}/view-participants`,
img:adminIcons.participantsColored
    },
    {
text:"Transactions",link:`${adminDashboardRoute}/view-transactions`,
img:adminIcons.paymentColored
    },
    {
        text: "Settings", link: `${adminDashboardRoute}/settings`,
        img: settings
    },
]

export default Data;