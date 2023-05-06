import { useEffect, useState } from "react"
import { Image, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { colors } from "../../config/colors"
import { getSavedUserName, getUserToken } from "../../contexts/UserContext"
import { getUserProfile } from "../../services/userService"
import jwt_decode from "jwt-decode";
import AsyncStorage from "@react-native-async-storage/async-storage"
import { showToast, yaarnboxMaxToken } from "../../utils/utils"
import { CustomButton } from "../../components/Button/Button"

export default ConfigurationScreen = ({ navigation }) => {
    const [ userToken, setUserToken ] = useState(null);
    const [ currentUser, setCurrentUser ] = useState(null);
    const [ selection, setSelection ] = useState(null);

    useEffect(() => {
        
        getUserToken().then(token => {
            setUserToken(token)
        }).catch(err => {
            console.warn(err)
        })

        getSavedUserName().then(name => {
            setCurrentUser(name);
        }).catch(err => {
            console.warn(err)
        })

    }, [])

    const handlePress = () => {
        if (!selection) return
        if (selection === "client") return navigation.navigate("Register Client")
        if (selection === "participant") return navigation.navigate("Register Participant")
    }

    return (
        <>
            <SafeAreaView style={configurationStyles.wrapper}>
                <SafeAreaView style={configurationStyles.container}>
                    <Image source={require("../../assets/yaarnbox-logo.png")} style={configurationStyles.logoImage} />
                    <View style={configurationStyles.titleContainer}>
                        <Text style={configurationStyles.titleText}>Hi {currentUser ? currentUser : "there"},</Text>
                        <Text style={configurationStyles.subtitle}>How would you love to use Yaarnbox?</Text>
                    </View>
                    <TouchableOpacity style={selection === "participant" ? Object.assign({}, configurationStyles.selectionContainer, configurationStyles.selectedContainer) : configurationStyles.selectionContainer} onPress={() => setSelection("participant")}>
                        <Text style={configurationStyles.purposeTitle}>As a participant</Text>
                        <Text style={configurationStyles.purposeSubTitle}>I'm looking for a remote research gig</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={selection === "client" ? Object.assign({}, configurationStyles.selectionContainer, configurationStyles.selectedContainer) : configurationStyles.selectionContainer} onPress={() => setSelection("client")}>
                        <Text style={configurationStyles.purposeTitle}>I'm a business/co </Text>
                        <Text style={configurationStyles.purposeSubTitle}>I'm looking to do data research for a brand</Text>
                    </TouchableOpacity>
                    <CustomButton title={"Continue"} handleButtonClick={handlePress} containerStyle={configurationStyles.continueBtnContainer} />
                </SafeAreaView>
            </SafeAreaView>
        </>
    )
}

const configurationStyles = StyleSheet.create({
    wrapper: {
        flex: 1,
        backgroundColor: colors.lightBlueColor,
    },
    container: {
        backgroundColor: colors.lightBlueColor,
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        width: "90%",
        alignSelf: "center",
    },
    titleContainer: {
        flex: 0.25,
        alignItems: "center",
        marginTop: 20,
    },
    titleText: {
        fontFamily: "Poppins",
        fontSize: 24,
        lineHeight: 36,
    },
    subtitle: {
        fontFamily: "Poppins",
        fontSize: 14,
        lineHeight: 23,
    },
    logoImage: {
        resizeMode: "contain",
        flex: 0.15,
    },
    selectionContainer: {
        borderColor: colors.greyColor,
        borderRadius: 15,
        borderWidth: 1,
        width: "100%",
        padding: 20,
        marginBottom: 40,
        alignItems: "center",
    },
    selectedContainer: {
        borderColor: colors.blueColor1,
    },
    continueBtnContainer: {
        width: "100%",
        flex: 0.12,
    },
    purposeTitle: {
        fontFamily: "Poppins",
        fontWeight: Platform.OS === "android" ? "bold" : "600",
        fontSize: 17,
        lineHeight: 26,
    },
    purposeSubTitle: {
        fontFamily: "Poppins",
        fontWeight: Platform.OS === "android" ? "lighter" : "300",
        fontSize: 12,
        lineHeight: 18,  
    },
})