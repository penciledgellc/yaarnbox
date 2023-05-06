import { useEffect, useState } from "react"
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native"
import { CustomButton } from "../../../components/Button/Button"
import { colors } from "../../../config/colors"
import RNPickerSelect from 'react-native-picker-select'
import { countriesData } from "../utils/countriesData"
import { stateData } from "../utils/stateData"
import LoadingSpinner from "../../../components/LoadingSpinner/LoadingSpinner"
import { registerParticipantUser } from "../../../services/userService"
import { getUserToken } from "../../../contexts/UserContext"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { showToast, userFullName, yaarnboxMaxToken } from "../../../utils/utils"

export default RegisterParticipantScreen = ({ navigation }) => {
    const [ participantDetails, setParticipantDetails ] = useState({
        ageGroup: "",
        language: "",
        country: "",
        state: "",
        industry: "",
        gender: "",
    })
    const [ states, setStates ] = useState([]);
    const [ requestLoading, setRequestLoading ] = useState(false);
    
    useEffect(() => {
        
        if (!participantDetails.country) return
        
        const foundCountry = stateData.find(state => state.country === participantDetails.country);
        if (!foundCountry) return
        
        setStates(foundCountry.states);

    }, [participantDetails.country])

    const handleRegisterParticipant = async () => {
        if (!participantDetails.ageGroup || participantDetails.ageGroup.length < 1) return
        if (!participantDetails.language || participantDetails.language.length < 1) return
        if (!participantDetails.country || participantDetails.country.length < 1) return
        if (!participantDetails.state || participantDetails.state.length < 1) return
        if (!participantDetails.industry || participantDetails.industry.length < 1) return
        if (!participantDetails.gender || participantDetails.gender.length < 1) return
        
        const token = await getUserToken();
        if (!token) return

        setRequestLoading(true);

        try {
            
            const responseHeaders = await (await registerParticipantUser(participantDetails, token)).headers;
            await AsyncStorage.removeItem(userFullName);
            await AsyncStorage.setItem(yaarnboxMaxToken, responseHeaders["auth-token"]);
            setRequestLoading(false);
            navigation.navigate('Participant Dashboard');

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
                        <Text style={registrationStyles.registrationItemText}>Gender</Text>
                        <RNPickerSelect style={registrationStyles.selectContainer}
                            onValueChange={(value) => setParticipantDetails(prevValue => { return { ...prevValue, gender: value } })} 
                            items={[
                                { label: "Male", value: "Male", key: "Male" },
                                { label: "Female", value: "Female", key: "Female" },
                                { label: "Prefer not to say", value: "Prefer not to say", key: "Prefer not to say" },
                            ]}
                        />
                    </View>
                    <View style={registrationStyles.registrationItem}>
                        <Text style={registrationStyles.registrationItemText}>Age bracket</Text>
                        <RNPickerSelect style={registrationStyles.selectContainer}
                            onValueChange={(value) => setParticipantDetails(prevValue => { return { ...prevValue, ageGroup: value } })} 
                            items={[
                                { label: "Below 18", value: "Below 18", key: "Below 18" },
                                { label: "19-24", value: "19-24", key: "19-24" },
                                { label: "25-30", value: "25-30", key: "25-30" },
                                { label: "31-35", value: "31-35", key: "31-35" },
                                { label: "36 and Above", value: "36 and Above", key: "36 and Above" },
                            ]}
                        />
                    </View>
                    <View style={registrationStyles.registrationItem}>
                        <Text style={registrationStyles.registrationItemText}>Language</Text>
                        <RNPickerSelect style={registrationStyles.selectContainer}
                            onValueChange={(value) => setParticipantDetails(prevValue => { return { ...prevValue, language: value } })} 
                            items={[
                                { label: "English", value: "English", key: "English" },
                                { label: "Yoruba", value: "Yoruba", key: "Yoruba" },
                                { label: "Hausa", value: "Hausa", key: "Hausa" },
                                { label: "Igbo", value: "Igbo", key: "Igbo" },
                                { label: "Pidgin", value: "Pidgin", key: "Pidgin" },
                            ]}
                        />
                    </View>
                    <View style={registrationStyles.registrationItem}>
                        <Text style={registrationStyles.registrationItemText}>Location</Text>
                        <RNPickerSelect style={registrationStyles.selectContainer}
                            onValueChange={(value) => setParticipantDetails(prevValue => { return { ...prevValue, country: value } })} 
                            items={countriesData}
                        />
                    </View>
                    <View style={registrationStyles.registrationItem}>
                        <Text style={registrationStyles.registrationItemText}>State</Text>
                        <RNPickerSelect style={registrationStyles.selectContainer}
                            onValueChange={(value) => setParticipantDetails(prevValue => { return { ...prevValue, state: value } })} 
                            items={states}
                        />
                    </View>
                    <View style={registrationStyles.registrationItem}>
                        <Text style={registrationStyles.registrationItemText}>Industry</Text>
                        <RNPickerSelect style={registrationStyles.selectContainer}
                            onValueChange={(value) => setParticipantDetails(prevValue => { return { ...prevValue, industry: value } })} 
                            items={[
                                { label: "Industrial and Consumer Goods", value: "Industrial and Consumer Goods", key: "Industrial and Consumer Goods" },
                                { label: "Technology, Media, and Telecommunication", value: "Technology, Media, and Telecommunication", key: "Technology, Media, and Telecommunication" },
                                { label: "Healthcare & Pharmaceuticals", value: "Healthcare & Pharmaceuticals", key: "Healthcare & Pharmaceuticals" },
                                { label: "Power & Utilities", value: "Power & Utilities", key: "Power & Utilities" },
                                { label: "Financial Services", value: "Financial Services", key: "Financial Services" },
                                { label: "Agriculture", value: "Agriculture", key: "Agriculture" },
                                { label: "Oil & Gas", value: "Oil & Gas", key: "Oil & Gas" },
                            ]}
                        />
                    </View>
                    {
                        requestLoading ? <LoadingSpinner style={registrationStyles.loadingSpinner} /> :
                        <CustomButton title={"Finish"} containerStyle={registrationStyles.finishBtnContainer} handleButtonClick={handleRegisterParticipant} />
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
    }
})