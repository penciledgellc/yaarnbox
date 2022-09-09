import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "./pages/signup/signup";
import Onboarding from "./pages/onboarding/onboarding";
import Dashboard from "./pages/dashboard/dashboard";
import AccountSetup from "./pages/account_setup/account_setup";
import EmailVerify from "./pages/email_verification/email_verification";
import WorkspaceSetup from "./pages/workspace_setup/workspace_setup";
import LandingPage from "./pages/landing-page/LandingPage";
import UserDashboard from "./pages/User/Index";
import Signin from "./pages/signin/signin";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/*" element={<LandingPage />} />
        <Route path="/dashboard/*" element={<Dashboard />} />
        <Route path="/user-dashboard/*" element={<UserDashboard />} />
        <Route path="/account_setup" element={<AccountSetup />} />
        <Route path="/email" element={<EmailVerify />} />
        <Route path="/workspace_setup" element={<WorkspaceSetup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
