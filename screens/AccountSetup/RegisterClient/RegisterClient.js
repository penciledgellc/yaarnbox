import { useEffect, useState } from "react"
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from "react-native"
import { CustomButton } from "../../../components/Button/Button"
import { colors } from "../../../config/colors"
import RNPickerSelect from 'react-native-picker-select'
import { countriesData } from "../utils/countriesData"
import { stateData } from "../utils/stateData"
import LoadingSpinner from "../../../components/LoadingSpinner/LoadingSpinner"
import { registerClientUser } from "../../../services/userService"
import { getUserToken } from "../../../contexts/UserContext"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { showToast, userFullName, yaarnboxMaxToken } from "../../../utils/utils"

export default RegisterClientScreen = ({ navigation }) => {
    const [ clientDetails, setClientDetails ] = useState({
        companyName: "",
        companyType: "",
        country: "",
        state: "",
        userRole: "",
    })
    const [ states, setStates ] = useState([]);
    const [ requestLoading, setRequestLoading ] = useState(false);
    
    useEffect(() => {
        
        if (!clientDetails.country) return
        
        const foundCountry = stateData.find(state => state.country === clientDetails.country);
        if (!foundCountry) return
        
        setStates(foundCountry.states);

    }, [clientDetails.country])

    const handleRegisterClient = async () => {
        if (!clientDetails.companyName || clientDetails.companyName.length < 1) return
        if (!clientDetails.companyType || clientDetails.companyType.length < 1) return
        if (!clientDetails.country || clientDetails.country.length < 1) return
        if (!clientDetails.state || clientDetails.state.length < 1) return
        if (!clientDetails.userRole || clientDetails.userRole.length < 1) return
        
        const token = await getUserToken();
        if (!token) return

        setRequestLoading(true);

        try {
            
            const responseHeaders = await (await registerClientUser(clientDetails, token)).headers;
            await AsyncStorage.removeItem(userFullName);
            await AsyncStorage.setItem(yaarnboxMaxToken, responseHeaders["auth-token"]);
            setRequestLoading(false);
            navigation.navigate('Client Dashboard');

        } catch (error) {
            showToast({ type: "error", text: error.response ? error.response.data : error.message });
            setRequestLoading(false);
        }
    }

    return (
        <>
            <SafeAreaView style={registrationStyles.wrapper}>
                <ScrollView contentContainerStyle={registrationStyles.container}>
                    <Image source={require("../../../assets/yaarnbox-logo.png")} style={registrationStyles.logoImage} />
                    <View style={registrationStyles.titleContainer}>
                        <Text style={registrationStyles.titleText}>Complete account setup</Text>
                    </View>
                    <View style={registrationStyles.registrationItem}>
                        <Text style={registrationStyles.registrationItemText}>Company Name</Text>
                        <TextInput placeholder="Your company name" style={registrationStyles.textInput} value={clientDetails.companyName} onChangeText={(value) => setClientDetails(prevValue => { return { ...prevValue, companyName: value } })} />
                    </View>
                    <View style={registrationStyles.registrationItem}>
                        <Text style={registrationStyles.registrationItemText}>Company Type</Text>
                        <TextInput placeholder="Your company type" style={registrationStyles.textInput} value={clientDetails.companyType} onChangeText={(value) => setClientDetails(prevValue => { return { ...prevValue, companyType: value } })} />
                    </View>
                    <View style={registrationStyles.registrationItem}>
                        <Text style={registrationStyles.registrationItemText}>Location</Text>
                        <RNPickerSelect style={registrationStyles.selectContainer}
                            onValueChange={(value) => setClientDetails(prevValue => { return { ...prevValue, country: value } })} 
                            items={countriesData}
                        />
                    </View>
                    <View style={registrationStyles.registrationItem}>
                        <Text style={registrationStyles.registrationItemText}>State</Text>
                        <RNPickerSelect style={registrationStyles.selectContainer}
                            onValueChange={(value) => setClientDetails(prevValue => { return { ...prevValue, state: value } })} 
                            items={states}
                        />
                    </View>
                    <View style={registrationStyles.registrationItem}>
                        <Text style={registrationStyles.registrationItemText}>User Role</Text>
                        <TextInput placeholder="Your role" style={registrationStyles.textInput} value={clientDetails.userRole} onChangeText={(value) => setClientDetails(prevValue => { return { ...prevValue, userRole: value } })} />
                    </View>
                    {
                        requestLoading ? <LoadingSpinner style={registrationStyles.loadingSpinner} /> :
                        <CustomButton title={"Finish"} containerStyle={registrationStyles.finishBtnContainer} handleButtonClick={handleRegisterClient} />
                    }
                </ScrollView>
            </SafeAreaView>
        </>
    )
}

export const registrationStyles = StyleSheet.create({
    wrapper: {
        flex: 1,
        backgroundColor: colors.lightBlueColor,
    },
    container: {
        backgroundColor: colors.lightBlueColor,
        alignItems: "center",
        justifyContent: "center",
        width: "90%",
        alignSelf: "center",
        marginTop: 50,
        paddingBottom: 180,
    },
    logoImage: {
        marginBottom: 20,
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
        marginBottom: 30,
    },
    finishBtnContainer: {
        width: "100%",
        padding: 10,
        marginTop: 30,
    },
    loadingSpinner: {
        width: "100%",
        padding: 16,
        marginTop: 30,
        backgroundColor: colors.blueColor1,
        borderRadius: 10,
    },
    registrationItem: {
        width: "100%",
        alignItems: "center",  
        justifyContent: "center",
        alignSelf: "center",
        marginBottom: 25,
    },
    registrationItemText: {
        fontFamily: "Poppins",
        fontSize: 16,
        lineHeight: 40,
    },
    selectContainer: {
        viewContainer: {
            backgroundColor: colors.veryLightGreyColor,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: colors.blueColor2,
            padding: 15,
        },
        inputAndroidContainer: {
            backgroundColor: colors.veryLightGreyColor,
            borderRadius: 15,
            borderWidth: 1,
            borderColor: colors.blueColor2,
        }
    },
    textInput: {
        backgroundColor: colors.whiteColor,
        padding: 20,
        width: "100%",
    }
})