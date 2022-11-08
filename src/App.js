import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "./pages/signup/signup";
import Onboarding from "./pages/onboarding/onboarding";
// import Dashboard from "./pages/dashboard/dashboard";
import AccountSetup from "./pages/account_setup/account_setup";
import EmailVerify from "./pages/email_verification/email_verification";

function App() {
  return (
    <BrowserRouter>
      <Routes>
      {/* <Route path="/" element={<HomePage/>}/> */}
        <Route path="/signup" element={<Signup />} />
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
      </Routes>


   
    </BrowserRouter>
  );
}

export default App;
