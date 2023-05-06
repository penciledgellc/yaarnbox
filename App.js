import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { colors } from './config/colors';
import Fonts from "./assets/fonts/font"
import WelcomeSplashScreen from './screens/WelcomeSplashScreen/WelcomeSplashScreen';
import * as Font from 'expo-font';
import LoginScreen from './screens/LoginScreen/LoginScreen';
import RegisterScreen from './screens/RegisterScreen/RegisterScreen';
import Toast from 'react-native-toast-message';
import VerifyScreen from './screens/VerifyScreen/VerifyScreen';
import ConfigurationScreen from './screens/ConfigurationScreen/ConfigurationScreen';
import ClientDashboard from './screens/ClientDashboard/ClientDashboard';
import ParticipantDashboard from './screens/ParticipantDashboard/ParticipantDashboard';
import { getSavedUserMail, getSavedUserName, getUserToken } from './contexts/UserContext';
import jwt_decode from "jwt-decode";
import RegisterParticipant from './screens/AccountSetup/RegisterParticipant/RegisterParticipant';
import QuantitativeProjectScreen from './screens/SingleProjectScreen/Participants/QuantitativeProjectScreen';
import QualitativeProjectScreen from './screens/SingleProjectScreen/Participants/QualitativeProjectScreen';
import ClientQuantitativeProjectScreen from './screens/SingleProjectScreen/Clients/QuantitativeProjectScreen';
import ClientQualitativeProjectScreen from './screens/SingleProjectScreen/Clients/QualitativeProjectScreen';
import TakeSurvey from './screens/ParticipateQuantitativeResearch/TakeSurvey';
import TakePoll from './screens/ParticipateQuantitativeResearch/TakePoll';
import ParticipantProjectsScreen from './screens/ProjectsScreen/Participants/ParticipantProjectsScreen';
import ParticipantWalletScreen from './screens/WalletsScreen/Participants/ParticipantWalletScreen';
import ParticipantProfilePage from './screens/UserProfilePage/Participants/ParticipantProfilePage';
import RegisterClient from './screens/AccountSetup/RegisterClient/RegisterClient';
import ClientsProjectScreen from './screens/ProjectsScreen/Clients/ClientsProjectScreen';
import ClientProfilePage from './screens/UserProfilePage/Clients/ClientProfilePage';
import { LogBox } from 'react-native';
import TakeTrivia from './screens/ParticipateQuantitativeResearch/TakeTrivia';

LogBox.ignoreLogs([
  'Non-serializable values were found in the navigation state',
]);


const Stack = createNativeStackNavigator();

export default function App() {
  const [ appIsReady, setAppIsReady ] = useState(false);
  const [ isLoggedIn, setIsLoggedIn ] = useState(false);
  const [ accountConfigured, setAccountConfigured ] = useState(true);
  const [ accountVerified, setAccountVerified ] = useState(true);
  const [ userMail, setUserMail ] = useState("");
  const [ clientAccount, setClientAccount ] = useState(false);
  const [ participantAccount, setParticipantAccount ] = useState(false);

  const checkIfUserIsLoggedIn = async () => {
    try {
      
      await Font.loadAsync(Fonts);
      
      const token = await getUserToken();
      const savedUserMail = await getSavedUserMail();
      const savedUsername = await getSavedUserName();
      
      if (savedUserMail) {
        setIsLoggedIn(true);
        setAccountConfigured(false);
        setUserMail(savedUserMail);
        return setAccountVerified(false);
      }

      if (savedUsername) setAccountConfigured(false);
      
      if (token) {

        setIsLoggedIn(true);
        
        const userDetails = jwt_decode(token);

        if (!userDetails.accountConfigured) return setAccountConfigured(false);
        if (userDetails.accountType === "client") return setClientAccount(true);
        if (userDetails.accountType === "participant") return setParticipantAccount(true);
        
        setAccountConfigured(true);
        setClientAccount(false);
        setParticipantAccount(false);
      }

    } catch (error) {
      
      console.warn(error);

    } finally {

      setAppIsReady(true);

    }
  }
  
  useEffect(() => {
    checkIfUserIsLoggedIn();
  }, [])

  if (!appIsReady) return null

  return (
    <>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {
            isLoggedIn ? 
            !accountConfigured ?
              <>
                { !accountVerified ? <Stack.Screen name='Verify Account' component={VerifyScreen} initialParams={{ email: userMail }} /> : <Stack.Screen name='Configure Account' component={ConfigurationScreen} /> }
                <Stack.Screen name='Login' component={LoginScreen} />
                <Stack.Screen name='Register' component={RegisterScreen} />
                <Stack.Screen name='Register Participant' component={RegisterParticipant} />
                <Stack.Screen name='Register Client' component={RegisterClient} />
                <Stack.Screen name='Participant Dashboard' component={ParticipantDashboard} />
                <Stack.Screen name='Client Dashboard' component={ClientDashboard} />
              </>
            :

            clientAccount ? <>
              <Stack.Screen name='Client Dashboard' component={ClientDashboard} /> 
              <Stack.Screen name='Login' component={LoginScreen} />
              <Stack.Screen name='Register' component={RegisterScreen} />
              <Stack.Screen name='Verify Account' component={VerifyScreen} initialParams={{ email: userMail }} />
              <Stack.Screen name='Configure Account' component={ConfigurationScreen} />
              <Stack.Screen name='Client Projects' component={ClientsProjectScreen} />
              <Stack.Screen name='Client Profile' component={ClientProfilePage} initialParams={{ setIsLoggedIn: setIsLoggedIn }}  />
              <Stack.Screen name='Client Quantitative Project Screen' component={ClientQuantitativeProjectScreen} />
              <Stack.Screen name='Client Qualitative Project Screen' component={ClientQualitativeProjectScreen} />
              { participantAccount && <Stack.Screen name='Participant Dashboard' component={ParticipantDashboard} /> }
            </>:
            
            participantAccount ? <>
              <Stack.Screen name='Participant Dashboard' component={ParticipantDashboard} /> 
              <Stack.Screen name='Login' component={LoginScreen} />
              <Stack.Screen name='Register' component={RegisterScreen} />
              <Stack.Screen name='Verify Account' component={VerifyScreen}  initialParams={{ email: userMail }} />
              <Stack.Screen name='Configure Account' component={ConfigurationScreen} />
              <Stack.Screen name='Participant Projects' component={ParticipantProjectsScreen} />
              <Stack.Screen name='Participant Wallet' component={ParticipantWalletScreen} />
              <Stack.Screen name='Participant Profile' component={ParticipantProfilePage} initialParams={{ setIsLoggedIn: setIsLoggedIn }}  />
              <Stack.Screen name='Participant Quantitative Project Screen' component={QuantitativeProjectScreen} />
              <Stack.Screen name='Participant Qualitative Project Screen' component={QualitativeProjectScreen} />
              <Stack.Screen name='Participant Take Survey' component={TakeSurvey} />
              <Stack.Screen name='Participant Take Poll' component={TakePoll} />
              <Stack.Screen name='Participant Take Trivia' component={TakeTrivia} />
              { clientAccount && <Stack.Screen name='Client Dashboard' component={ClientDashboard} /> }
            </> :
            
            <>
              <Stack.Screen name='Login' component={LoginScreen} /> 
              <Stack.Screen name='Register' component={RegisterScreen} />
              <Stack.Screen name='Verify Account' component={VerifyScreen} initialParams={{ email: userMail }} />
              <Stack.Screen name='Configure Account' component={ConfigurationScreen} />
              <Stack.Screen name='Register Participant' component={RegisterParticipant} />
              <Stack.Screen name='Register Client' component={RegisterClient} />
              { isLoggedIn ? <Stack.Screen name='Client Dashboard' component={ClientDashboard} /> : <Stack.Screen name='Login' component={LoginScreen} /> }
              { isLoggedIn ? <Stack.Screen name='Participant Dashboard' component={ParticipantDashboard} /> : <Stack.Screen name='Login' component={LoginScreen} /> }
            </> :

            <>
              <Stack.Screen name='Welcome' component={WelcomeSplashScreen} />
              <Stack.Screen name='Login' component={LoginScreen} />
              <Stack.Screen name='Register' component={RegisterScreen} />
              <Stack.Screen name='Verify Account' component={VerifyScreen} initialParams={{ email: userMail }} />
              <Stack.Screen name='Configure Account' component={ConfigurationScreen} />
              <Stack.Screen name='Client Dashboard' component={ClientDashboard} />
              <Stack.Screen name='Client Projects' component={ClientsProjectScreen} />
              <Stack.Screen name='Client Profile' component={ClientProfilePage} initialParams={{ setIsLoggedIn: setIsLoggedIn }}  />
              <Stack.Screen name='Participant Dashboard' component={ParticipantDashboard} />
              <Stack.Screen name='Participant Wallet' component={ParticipantWalletScreen} />
              <Stack.Screen name='Participant Profile' component={ParticipantProfilePage} initialParams={{ setIsLoggedIn: setIsLoggedIn }}  />
              <Stack.Screen name='Register Participant' component={RegisterParticipant} />
              <Stack.Screen name='Register Client' component={RegisterClient} />
              <Stack.Screen name='Participant Projects' component={ParticipantProjectsScreen} />
              <Stack.Screen name='Participant Quantitative Project Screen' component={QuantitativeProjectScreen} />
              <Stack.Screen name='Participant Qualitative Project Screen' component={QualitativeProjectScreen} />
              <Stack.Screen name='Client Quantitative Project Screen' component={ClientQuantitativeProjectScreen} />
              <Stack.Screen name='Client Qualitative Project Screen' component={ClientQualitativeProjectScreen} />
              <Stack.Screen name='Participant Take Survey' component={TakeSurvey} />
              <Stack.Screen name='Participant Take Poll' component={TakePoll} />
              <Stack.Screen name='Participant Take Trivia' component={TakeTrivia} />
            </>  
          }
        </Stack.Navigator>
        <StatusBar backgroundColor={colors.greyBackGroundColor} />
      </NavigationContainer>
      <Toast />
    </>
  );
}
