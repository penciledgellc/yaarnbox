import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "./pages/signup/signup";
import Login from "./pages/login/Login";
import Onboarding from "./pages/onboarding/onboarding";
import Dashboard from "./pages/dashboard/dashboard";
import AccountSetup from "./pages/account_setup/account_setup";
import EmailVerify from "./pages/email_verification/email_verification";
import { toast, ToastContainer } from "react-toastify";
import { useContext, useEffect } from "react";
import { getUserProfile } from "./services/userService";
import { UserContext,yaarnBoxMaxToken,USER_PROFILE} from "./context/UserContext";
import WorkspaceSetup from "./pages/workspace_setup/workspace_setup";
import { ProjectsContextProvider } from "./context/ProjectsContext";
import LandingPage from "./pages/landing-page/LandingPage";
import UserDashboard from "./pages/User/Index";
import ParticipantAccountSetup from "./pages/account_setup/participant_account_setup";
import Signin from "./pages/signin/signin";

function App() {
// const {userDispatch,userTokenDetails} = useContext(UserContext)
// useEffect(()=>{
// getUserProfile(userTokenDetails.token,userTokenDetails.accountType).then(res=>{
//   console.log(res)
//   userDispatch({
//         type:USER_PROFILE,
//       payload:res.data
//             })
// }).catch(err=>{
//   toast.error(err.response.data)
// })

// },[])

  return (
    <BrowserRouter>
    <ToastContainer/>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Login />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/*" element={<LandingPage />} />
        <Route path="/dashboard/*" element={ 
          <ProjectsContextProvider>
            <Dashboard />
          </ProjectsContextProvider>
        } />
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
      </Routes>
    </BrowserRouter>
  );
}

export default App;
