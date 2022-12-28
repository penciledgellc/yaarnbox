import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "./pages/signup/signup";
import Login from "./pages/login/Login";
import Onboarding from "./pages/onboarding/onboarding";
// import Dashboard from "./pages/dashboard/dashboard";
import AccountSetup from "./pages/account_setup/account_setup";
import EmailVerify from "./pages/email_verification/email_verification";
import { ToastContainer } from "react-toastify";
import { useContext, useEffect } from "react";
import WorkspaceSetup from "./pages/workspace_setup/workspace_setup";
import { ProjectsContextProvider } from "./context/ProjectsContext";
import VideoConferencing from "./pages/dashboard/videoConferencing/VC";
import { MeetingContext } from "./context/MeetContext";
import { connectWithSocketIOServer, updateSocketId } from "./utils/wss";
// import HomePage from "./pages/HomePage";
import DashboardHome from "./pages/dashboard/client/home/DashboardHome";
import ClientProjects from "./pages/dashboard/client/projects/projects";
import ClientSettings from "./pages/dashboard/client/settings/Settings";
import ClientAnalytics from "./pages/dashboard/client/analytics/Analytics";
// import CreateReport from "./pages/dashboard/client/create_report/createReport";
import { UserContext } from "./context/UserContext";
import LandingPage from "./pages/landing-page/LandingPage";
import UserDashboard from "./pages/User/Index";
import ParticipantAccountSetup from "./pages/account_setup/participant_account_setup";
import Presentation from "./pages/PresentationPage/Presentation";
import ReportsPreview from "./pages/dashboard/client/create_report/reportPages/ReportPreview";

import {useSelector,useDispatch} from "react-redux";
import ExternalParticipantScreen from "./pages/external_participant/ExternalParticipantScreen";
import ClientReports from "./pages/dashboard/client/reports/reports";
import { ReportsContextProvider } from "./context/ReportsContext";
import ForgotPassword from "./pages/forgot-password";
import OnboardBilling from "./pages/account_setup/payment";
import TrasnscribeAudio from "./pages/dashboard/client/transcribe";
import {useLocation} from "react-router-dom"
import {getRoomGroupMessages} from "./services/userService";
import { setMessages } from "./store/meeting";
import AdminLogin from "./pages/admin/login/Login"
import AdminDasboardHomePage from "./pages/admin/dashboard/home";
import ViewClients from "./pages/admin/dashboard/clients";
import ViewParticipants from "./pages/admin/dashboard/participants";
import AdminSettings from "./pages/admin/dashboard/settings";
import ViewProjects from "./pages/admin/dashboard/projects";
import ViewTransactions from "./pages/admin/dashboard/transactions";
import ViewParticipantProjects from "./pages/admin/dashboard/participant-projects"


function App() {
const {userTokenDetails} = useContext(UserContext)
const {socketId,roomId,messages} = useSelector(state=>state.meet)

const dispatch = useDispatch()
  useEffect(()=>{
connectWithSocketIOServer(userTokenDetails?.id)
  },[])


  return <></>

  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
      {/* <Route path="/" element={<HomePage/>}/> */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/" element={<LandingPage />} />
        <Route path="/user-dashboard/*" element={ 
          <ProjectsContextProvider>
            <UserDashboard />
          </ProjectsContextProvider>
        } />
        <Route path="/account_setup" element={<AccountSetup />} />
        <Route path="/participant-setup" element={<ParticipantAccountSetup />} />
        <Route path="/verify-account" element={<EmailVerify />}>
          <Route path=":verificationCode" element={<EmailVerify />} />
        </Route>
        <Route path="/email" element={<EmailVerify />} />
        <Route path="/workspace_setup" element={<WorkspaceSetup />} />
         <Route path="/meeting" element={
            <VideoConferencing />
        } />
        
        {/* <Route path="/join-meeting" element={<VideoConferencing/>}/> */}
        <Route path="/client/dashboard" element={
            <ProjectsContextProvider>
                <DashboardHome/>
            </ProjectsContextProvider>}
        />
        <Route path="/client/dashboard/projects/*" element={
            <ProjectsContextProvider>
                <ClientProjects/>
            </ProjectsContextProvider>}
        />
        {/* <Route path="/client/dashboard/analytics/*" element={<ClientAnalytics />} /> */}
        {/* <Route path="/meeting" element={<VC />} /> */}
        <Route path="/client/dashboard/settings/*" element={<ClientSettings />} />
        <Route path="/client/dashboard/reports/*" element={
          <ProjectsContextProvider>
            <ReportsContextProvider>
              <ClientReports />
            </ReportsContextProvider>
          </ProjectsContextProvider>} 
        />
        <Route path="/research/reports/:id" element={<Presentation />} />
        <Route path="/client/dashboard/reports/create/preview-report/*" element={
          <ReportsContextProvider>
            <ReportsPreview />
          </ReportsContextProvider>}
        />

         {/* routes for clients */}
<Route path="/client/dashboard" element={
  <ProjectsContextProvider>
<DashboardHome/>
  </ProjectsContextProvider>
}/>
<Route path="/client/dashboard/projects/*" element={
  <ProjectsContextProvider>
<ClientProjects/>
  </ProjectsContextProvider>
}/>
{/* <Route path="client/dashboard/settings/*" element={<ClientSettings/>}/> */}
<Route path="/client/dashboard/analytics/*" element={
  <ProjectsContextProvider>
    <ClientAnalytics />
  </ProjectsContextProvider>
} />
<Route path="/client/dashboard/transcribe" element={<TrasnscribeAudio/>}/>

<Route path="/external/:projectId/:quanType/:researchItemId" element={<ExternalParticipantScreen />} />

{/* end */}


<Route path="/forgot-password" exact element={<ForgotPassword/>}/>

<Route path="/onboarding-payment" exact element={<OnboardBilling/>}/>



{/* admin routes */}
   
<Route path="/pc/admin/login" exact element={<AdminLogin/>}/>
<Route path="/pc/admin/dashboard" exact element={<AdminDasboardHomePage/>}/>
<Route path="/pc/admin/dashboard/view-clients" exact element={<ViewClients/>}/>
<Route path="/pc/admin/dashboard/view-participants" exact element={<ViewParticipants/>}/>
<Route path="/pc/admin/dashboard/settings/*" element={<AdminSettings/>}/>
<Route path="/pc/admin/dashboard/view-projects" exact element={<ViewProjects/>}/>
<Route path="/pc/admin/dashboard/view-transactions" exact element={<ViewTransactions/>}/>
<Route path="/pc/admin/dashboard/participants-projects" exact element={<ViewParticipantProjects/>}/>

   {/* end of admin routes */}


      </Routes>

    </BrowserRouter>
  );
}

export default App;
