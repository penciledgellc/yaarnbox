import { useEffect, useState } from "react"
import { Dimensions, Image, Platform, ScrollView, StyleSheet, Text, TextInput, View } from "react-native"
import { colors } from "../../config/colors";
import { loginUser } from "../../services/userService";
import { CustomButton } from "../../components/Button/Button";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import { showToast, validateEmail, yaarnboxMaxToken } from "../../utils/utils";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getSavedUserMail } from "../../contexts/UserContext";
import { KeyboardAvoidingView } from "react-native";

const { width, height } = Dimensions.get("window");

export default LoginScreen = ({ navigation }) => {
    const [ email, setEmail ] = useState("");
    const [ password, setPassword ] = useState("");
    const [ validEmail, setValidEmail ] = useState(false);
    const [ requestLoading, setRequestLoading ] = useState(false);

    useEffect(() => {
        if ( email.length < 1 ) return setValidEmail(true);

        if (validateEmail(email)) return setValidEmail(true);

        setValidEmail(false);

    }, [email])

    const handleLoginBtnClick = async () => {
        if (email.length < 1) return
        if (!validEmail) return

        setRequestLoading(true);
        const dataToPost = {
            email: email,
            password: password,
        }

        try {
            const response = await loginUser(dataToPost);
            const data = response.data;
            
            setRequestLoading(false);
            await AsyncStorage.setItem(yaarnboxMaxToken, response.headers["auth-token"]);
            
            const savedUserMail = await getSavedUserMail();
            
            if (savedUserMail) return navigation.navigate('Verify Account', { email: savedUserMail });
            if (!data.accountConfigured) return navigation.navigate('Configure Account');
            if (data.accountType === "client") return navigation.navigate('Client Dashboard');
            if (data.accountType === "participant") return navigation.navigate('Participant Dashboard');
            
        } catch (error) {
            setRequestLoading(false);
            showToast({ type: "error", text: error.response ? error.response.data : error.message});
        }
    }

    const handleForgotPasswordBtnClick = () => {
        showToast({ type: "info", text: "Still in develpment"});
    }

    const handleCreateAccountClick = () => {
        if (requestLoading) return 
        navigation.navigate('Register');
    }

    return (
        <>
            <ScrollView >
            <KeyboardAvoidingView style={loginStyles.container}>
                <Image source={require("../../assets/yaarnbox-logo.png")} style={loginStyles.logoImage} />
                <Text style={loginStyles.headerText}>Login</Text>

                <View style={loginStyles.inputContainer}>
                    <Text style={loginStyles.infoText}>Email</Text>
                    <TextInput style={loginStyles.inputItem} onChangeText={setEmail} value={email} placeholder={"email@domain.com"} />
                </View>

                <View style={loginStyles.inputContainer}>
                    <Text style={loginStyles.infoText}>Password</Text>
                    <TextInput style={loginStyles.inputItem} secureTextEntry={true} onChangeText={setPassword} value={password} placeholder={"......."} />
                </View>
                
                {
                    requestLoading ? <LoadingSpinner style={loginStyles.loadingSpinner} /> :
                    <CustomButton title={"Login"} handleButtonClick={handleLoginBtnClick} containerStyle={loginStyles.loginBtnContainer} />
                }

                <CustomButton title={"Forgot password?"} handleButtonClick={handleForgotPasswordBtnClick} containerStyle={loginStyles.forgotTextContainer} buttonTextColor={colors.blackColor} />
                <Text style={{ color: colors.greyColor }}>Or</Text>
                
                <CustomButton title={"Create Account"} containerStyle={loginStyles.accountRerouteTextContainer} buttonTextStyle={loginStyles.accountRerouteText} buttonTextColor={colors.greyColor} handleButtonClick={handleCreateAccountClick} />
                
            </KeyboardAvoidingView>
            </ScrollView>
        </>
    )
}

const loginStyles = StyleSheet.create({
    container: {
        marginTop: 10,
        height: height,
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        width: "90%",
        alignSelf: "center",
    },
    logoImage: {
        flex: 0.15,
        resizeMode: "contain",
    },
    headerText: {
        fontFamily: "Poppins",
        fontWeight: Platform.OS === "android" ? "bold" : "500",
        fontSize: 30,
        lineHeight: 45,
        alignSelf: "flex-start",
        flex: 0.12,
    },
    inputContainer: {
        alignSelf: "flex-start",
        width: "100%",
        flex: height < 700 ? 0.2 : 0.17,
    },
    infoText: {
        fontFamily: "Poppins",
        fontWeight: Platform.OS === "android" ?  "normal": "400",
        fontSize: 17,
        lineHeight: 26,
    },
    inputItem: {
        borderRadius: 10,
        backgroundColor: colors.veryLightGreyColor,
        padding: height < 700 ? 11 : 18,
        width: "100%",
    },
    loginBtnContainer: {
        flex: 0.08,
        marginBottom: 5,
        width: "100%",
    },
    forgotTextContainer: {
        backgroundColor: "transparent",
        marginTop: 5,
        marginBottom: 5,
    },
    accountRerouteTextContainer: {
        backgroundColor: "transparent",
        flex: 0.11,
    },
    accountRerouteText: {
        textDecorationColor: colors.greyColor,
        textDecorationLine: "underline",
        textDecorationStyle: "solid",
        fontFamily: 'Poppins',
        fontWeight: Platform.OS === "android" ? "normal" : "400",
        fontSize: 19,
        lineHeight: 28,
    },
    loadingSpinner: {
        backgroundColor: colors.paleBlueColor,
        flex: 0.08,
        borderRadius: 10,
        alignItems: "center",
        alignSelf: "center",
        justifyContent: "center",
        width: "100%"
    }
})