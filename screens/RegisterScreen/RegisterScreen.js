import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TextInput, View } from "react-native"
import { colors } from "../../config/colors";
import { CustomButton } from "../../components/Button/Button"
import { showToast, userFullName, userMailKey, validateEmail, yaarnboxMaxToken } from "../../utils/utils";
import { registerUser } from "../../services/userService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { KeyboardAvoidingView } from "react-native";
import { Dimensions } from "react-native";
import { ScrollView } from "react-native";

const { width, height } = Dimensions.get("window");

export default RegisterScreen = ({ navigation }) => {
    const [ fullName, setFullName ] = useState("");
    const [ email, setEmail ] = useState("");
    const [ password, setPassword ] = useState("");
    const [ validEmail, setValidEmail ] = useState(false);
    const [ requestLoading, setRequestLoading ] = useState(false);

    useEffect(() => {
        if ( email.length < 1 ) return setValidEmail(true);

        if (validateEmail(email)) return setValidEmail(true);

        setValidEmail(false);

    }, [email])

    const handleSignupBtnClick = async () => {
        if (email.length < 1) return
        if (fullName.length < 1) return
        if (!validEmail) return

        setRequestLoading(true);
        const dataToPost = {
            email: email,
            password: password,
            name: fullName,
        }

        try {
            
            const response = await registerUser(dataToPost);
            
            await AsyncStorage.setItem(userMailKey, dataToPost.email);
            await AsyncStorage.setItem(userFullName, dataToPost.name);

            setRequestLoading(false);
            navigation.navigate("Verify Account", { email: email })
        
        } catch (error) {
            setRequestLoading(false);
            showToast({ type: "error", text: error.response ? error.response.data : error.message});
        }
    }

    const handleAccountLoginBtnClick = () => {
        if (requestLoading) return
        navigation.navigate('Login');
    }

    return (
        <>
            <ScrollView>
            <KeyboardAvoidingView style={registerStyles.container}>
                <Image source={require("../../assets/yaarnbox-logo.png")} style={registerStyles.logoImage} />
                <Text style={registerStyles.headerText}>Register</Text>

                <View style={registerStyles.inputContainer}>
                    <Text style={registerStyles.infoText}>Full name</Text>
                    <TextInput style={registerStyles.inputItem} onChangeText={setFullName} value={fullName} placeholder={"Emmanuel Uche"} />
                </View>

                <View style={registerStyles.inputContainer}>
                    <Text style={registerStyles.infoText}>Email</Text>
                    <TextInput style={registerStyles.inputItem} onChangeText={setEmail} value={email} placeholder={"email@domain.com"} />
                </View>

                <View style={registerStyles.inputContainer}>
                    <Text style={registerStyles.infoText}>Password</Text>
                    <TextInput style={registerStyles.inputItem} secureTextEntry={true} onChangeText={setPassword} value={password} placeholder={"......."} />
                </View>
                
                {
                    requestLoading ? <LoadingSpinner style={registerStyles.loadingSpinner} /> :
                    <CustomButton title={"Sign up"} handleButtonClick={handleSignupBtnClick} containerStyle={registerStyles.loginBtnContainer} />
                }
                <Text style={{ color: colors.greyColor, marginBottom: 5 }}>Or</Text>
                
                <CustomButton title={"Login to your account"} containerStyle={registerStyles.accountRerouteTextContainer} buttonTextStyle={registerStyles.accountRerouteText} buttonTextColor={colors.greyColor} handleButtonClick={handleAccountLoginBtnClick} />
                
            </KeyboardAvoidingView>
            </ScrollView>
        </>
    )
}

const registerStyles = StyleSheet.create({
    container: {
        marginTop: 20,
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
        fontWeight: Platform.OS === "android" ? "normal" : "400",
        fontSize: 17,
        lineHeight: 26,
    },
    inputItem: {
        borderRadius: 10,
        backgroundColor: colors.veryLightGreyColor,
        padding: height < 700 ? 11 : 18,
        width: "100%",
        marginTop: 5,
    },
    loginBtnContainer: {
        flex: 0.08,
        marginTop: 10,
        marginBottom: 15,
        width: "100%",
    },
    loadingSpinner: {
        backgroundColor: colors.paleBlueColor,
        flex: 0.08,
        borderRadius: 10,
        alignItems: "center",
        alignSelf: "center",
        justifyContent: "center",
        width: "100%"
    },
    forgotTextContainer: {
        backgroundColor: "transparent",
        marginTop: 5,
        marginBottom: 5,
    },
    accountRerouteTextContainer: {
        backgroundColor: "transparent",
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
})