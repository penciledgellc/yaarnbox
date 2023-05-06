import { useEffect, useState } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native"
import { Text } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import BottomSheet from "react-native-simple-bottom-sheet"
import { TextInput } from "react-native"
import { CustomButton } from "../../components/Button/Button"
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner"
import { colors } from "../../config/colors"
import { verifyUser } from "../../services/userService"
import { showToast, userMailKey } from "../../utils/utils"
import AsyncStorage from "@react-native-async-storage/async-storage"

export default VerifyScreen = ({ navigation, route }) => {
    const [ currentUserMail, setCurrentUserMail ] = useState(null);
    const [ verificationCode, setVerificationCode ] = useState("");
    const [ verificationLoading, setVerificationLoading ] = useState(false);

    useEffect(() => {

        if (!route.params || !route.params.email) return navigation.navigate("Login");
        setCurrentUserMail(route.params.email);

    }, [route])

    const handleVerifyAccount = async () => {
        if (verificationCode.length < 1) return

        setVerificationLoading(true);

        try {
            const response = await (await verifyUser(verificationCode)).data;
            await AsyncStorage.removeItem(userMailKey);
            showToast({ type: "success", text: "Successfully verified account!"})
            navigation.navigate("Login");
        } catch (error) {
            showToast({ type: "error", text: error.response ? error.response.data : error.message});
            setVerificationLoading(false)
        }
    }

    return (
        <>
            <SafeAreaView style={verifyStyles.container}>    
                <BottomSheet isOpen>
                    <View style={verifyStyles.bottomSheet}>
                        <Text style={verifyStyles.headingText}>Verify account</Text>
                        <Text style={verifyStyles.infoText}> 
                            We've sent a special verification code to {currentUserMail ? currentUserMail : ""}. Please check for the code and enter below.
                        </Text>
                        <TextInput style={verifyStyles.inputText} value={verificationCode} onChangeText={setVerificationCode} />
                        {
                            verificationLoading ? <LoadingSpinner style={verifyStyles.loadingSpinner} /> : 
                            <CustomButton title={"Verify"} containerStyle={verifyStyles.verifyButtonContainer} handleButtonClick={handleVerifyAccount} />
                        }
                    </View>
                </BottomSheet>
            </SafeAreaView>
        </>
    )
}

const verifyStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.darkBgColor,
    },
    bottomSheet: {
        flex: 1,
        width: "100%",
    },
    headingText: {
        fontSize: 24,
        marginTop: 10,
        marginBottom: 20,
    },  
    infoText: {
        marginBottom: 20,
        fontSize: 14,
    },
    inputText: {
        borderRadius: 10,
        padding: 18,
        borderWidth: 1,
        borderColor: "rgba(103, 114, 148, 0.16)",
        width: "100%",
        textAlign: "center"
    },
    loadingSpinner: {
        backgroundColor: colors.paleBlueColor,
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        alignSelf: "center",
        justifyContent: "center",
        width: "100%",
        marginTop: 20,
        marginBottom: 100,
    },
    verifyButtonContainer: {
        marginTop: 20,
        marginBottom: 100,
        padding: 8,
        width: "100%"
    },
})