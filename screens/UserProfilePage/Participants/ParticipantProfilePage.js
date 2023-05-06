import { useEffect, useState } from "react";
import { Platform, RefreshControl, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"
import ParticipantNavigationBar from "../../../components/BottomNavigationBar/ParticipantNavigationBar";
import ItemTitle from "../../../components/ItemTitleWithInfo/ItemTitle";
import ProfileImageItem from "../../../components/ProfileImageItem/ProfileImageItem";
import { getUserToken } from "../../../contexts/UserContext";
import { showToast, validateEmail, yaarnboxMaxToken } from "../../../utils/utils";
import jwt_decode from "jwt-decode";
import { editUserPassword, editUserProfile, getUserProfile } from "../../../services/userService";
import Icon from '@expo/vector-icons/MaterialIcons'
import HorizontalBorder from "../../../components/HorizontalBorder/HorizontalBorder";
import { colors } from "../../../config/colors";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as DocumentPicker from 'expo-document-picker';
import BackArrowButton from "../../../components/BackArrowButton/BackArrowButton";
import { CustomButton } from "../../../components/Button/Button";
import RNPickerSelect from 'react-native-picker-select'
import LoadingSpinner from "../../../components/LoadingSpinner/LoadingSpinner";

export default ParticipantProfilePage = ({ navigation, route }) => {
    const [ refreshing, setRefreshing ] = useState(false);
    const [ userData, setUserData ] = useState(null);
    const [ profileScreens, setProfileScreens ] = useState({
        showGeneralScreen: false,
        showPasswordScreen: false,
        showBillingScreen: false,
    })
    const [ participantDetails, setParticipantDetails ] = useState({
        name: "",
        industry: "",
        email: "",
        oldPassword: "",
        newPassword: "",
        confirmNewPassword: "",
    })
    const [ updateLoading, setUpdateLoading ] = useState(false);

    useEffect(() => {
        
        getUserToken().then(async (token) => {
            const userDetails = jwt_decode(token);
            try {
                const data = await (await getUserProfile(token, `${userDetails.accountType}s`)).data;
                setParticipantDetails({
                    name: data.user.name,
                    email: data.user.email,
                    industry: data.industry,
                })
                setUserData(data);
            } catch (error) {
                showToast({ type: "error", text: error.response ? error.response.data : error.message })
            }
        }).catch(err => {
            console.warn(err)
        })

    }, [])

    const handleRefresh = async () => {
        setRefreshing(true);
        const token = await getUserToken();

        if (!token) return setRefreshing(false);

        const userDetails = jwt_decode(token);
        try {
            const data = await (await getUserProfile(token, `${userDetails.accountType}s`)).data;
            setUserData(data);
            setParticipantDetails({
                name: data.user.name,
                email: data.user.email,
                industry: data.industry,
            })
            setRefreshing(false);
            setUpdateLoading(false);
        } catch (error) {
            showToast({ type: "error", text: error.response ? error.response.data : error.message });
            setRefreshing(false);
            setUpdateLoading(false);
        }
    }

    const handleProfileImageClick = () => {
        if (Platform.OS === "ios") return showToast({ "type": "info", "text": "Please use the website to update your profile image."})
        
        try {
            const res = DocumentPicker.getDocumentAsync({
                type: "image/*"
            })
            console.log("file->", res)
        } catch (error) {
            console.warn(error)
        }
        return
    }

    const handleProfileItemClick = (selection) => {
        return
        setProfileScreens({ showGeneralScreen: false, showBillingScreen: false, showPasswordScreen: false });
        switch (selection) {
            case "general":
                setProfileScreens({ showGeneralScreen: true, showBillingScreen: false, showPasswordScreen: false });
                break;
            case "billing":
                setProfileScreens({ showGeneralScreen: false, showBillingScreen: true, showPasswordScreen: false });
                break;
            case "password":
                setProfileScreens({ showGeneralScreen: false, showBillingScreen: false, showPasswordScreen: true });
                break;
            default:
                setParticipantDetails({
                    name: userData.user.name,
                    email: userData.user.email,
                    industry: userData.industry,
                })
                break;
        }
    }

    const handleUpdateDetails = async (selection) => {
        const token = await getUserToken();

        if (!token) return;

        setUpdateLoading(true);
        const userDetails = jwt_decode(token);

        switch (selection) {
            case "general":
                if (!validateEmail(participantDetails.email)) {
                    setUpdateLoading(false);
                    return showToast({ type: "error", text: "Please enter a valid email" })
                }

                const newProfileData = (({ name, industry, email }) => ({name, industry, email }))(participantDetails);
                
                try {
                    const data = await (await editUserProfile(token, `${userDetails.accountType}s`, newProfileData)).data;
                    setUserData(data);
                    showToast({ type: "success", text: "Successfully updated details!" })
                    setUpdateLoading(false);
                } catch (error) {
                    setUpdateLoading(false);
                    showToast({ type: "error", text: error.response ? error.response.data : error.message })
                }
                setProfileScreens({ showGeneralScreen: false, showBillingScreen: false, showPasswordScreen: false });
                break;
            case "password":
                if (!participantDetails.newPassword && !participantDetails.oldPassword && !participantDetails.confirmNewPassword) {
                    setUpdateLoading(false);
                    return setProfileScreens({ showGeneralScreen: false, showBillingScreen: false, showPasswordScreen: false });
                }
                
                if (!participantDetails.newPassword || !participantDetails.oldPassword || !participantDetails.confirmNewPassword) {
                    setUpdateLoading(false);
                    return showToast({ type: "error", text: "Please fill all fields" })
                }

                if (participantDetails.newPassword !== participantDetails.confirmNewPassword) {
                    setUpdateLoading(false);
                    return showToast({ type: "info", text: "Passwords do not match" })
                }

                const newPasswordDetails = (({ newPassword, oldPassword }) => ({ newPassword, oldPassword }))(participantDetails);
                
                try {
                    const data = await (await editUserPassword(token, userDetails.accountType, newPasswordDetails)).data;
                    showToast({ type: "success", text: data })
                    setUpdateLoading(false);
                } catch (error) {
                    setUpdateLoading(false);
                    showToast({ type: "error", text: error.response ? error.response.data : error.message })
                }
                setProfileScreens({ showGeneralScreen: false, showBillingScreen: false, showPasswordScreen: false });
                break;

            default:
                setUpdateLoading(false);
                setProfileScreens({ showGeneralScreen: false, showBillingScreen: false, showPasswordScreen: false });
                break;
        }
    } 

    const handleLogoutBtnClick = async () => {
        try {
            await AsyncStorage.removeItem(yaarnboxMaxToken);   
            route.params.setIsLoggedIn && route.params.setIsLoggedIn(false);
            navigation.navigate("Login");
        } catch (error) {
            console.warn(error)
        }
    }

    return (
        <>
            <ScrollView contentContainerStyle={participantProfileStyles.scrollContainer} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}>
                {
                    (profileScreens.showGeneralScreen || profileScreens.showPasswordScreen || profileScreens.showBillingScreen) && <>
                        <BackArrowButton style={participantProfileStyles.backButton} handleBackButtonClick={handleProfileItemClick} />
                    </>
                }
                {
                    !profileScreens.showGeneralScreen && !profileScreens.showPasswordScreen && !profileScreens.showBillingScreen && <>
                        <ItemTitle title={"My profile"} />
                        <ProfileImageItem style={participantProfileStyles.profileContainerStyle} userImage={userData ? userData.image_url : null} userName={userData ? userData.user.name : ""} handleProfileImageClick={handleProfileImageClick} />
                    </>
                }
                {
                    !profileScreens.showGeneralScreen && !profileScreens.showPasswordScreen && !profileScreens.showBillingScreen && <>
                        <TouchableOpacity style={participantProfileStyles.selectItem} onPress={() => handleProfileItemClick("general")}>
                            <Text>General</Text>
                            <Icon name="keyboard-arrow-right" style={{ fontSize: 20 }} />
                        </TouchableOpacity>
                        <HorizontalBorder style={{ borderBottomColor: colors.greyColor }} />
                        <TouchableOpacity style={participantProfileStyles.selectItem} onPress={() => handleProfileItemClick("password")}>
                            <Text>Password</Text>
                            <Icon name="keyboard-arrow-right" style={{ fontSize: 20 }} />
                        </TouchableOpacity>
                        <HorizontalBorder style={{ borderBottomColor: colors.greyColor }} />
                        {/* <TouchableOpacity style={participantProfileStyles.selectItem} onPress={() => handleProfileItemClick("billing")}>
                            <Text>Billing</Text>
                            <Icon name="keyboard-arrow-right" style={{ fontSize: 20 }} />
                        </TouchableOpacity> */}
                        <HorizontalBorder style={{ borderBottomColor: colors.greyColor }} />
                        <TouchableOpacity style={participantProfileStyles.logoutContainer} onPress={handleLogoutBtnClick}>
                            <Text style={{ color: colors.redColor }}>Logout</Text>
                            <Icon name="logout" style={{ fontSize: 20 }} color={colors.redColor} />
                        </TouchableOpacity>
                    </>
                }
                {
                    profileScreens.showGeneralScreen && <>
                        <ItemTitle style={participantProfileStyles.currentSelectedItem} title={"General"} removeIcon={true} textColor={colors.blueColor1} fontSize={15} />
                        <View style={participantProfileStyles.inputContainer}>
                            <Text style={participantProfileStyles.inputTitle}>Your Name</Text>
                            <TextInput style={participantProfileStyles.inputItem} value={participantDetails.name ? participantDetails.name : ""} onChangeText={(value) => setParticipantDetails(prevValue => { return { ...prevValue, name: value } })} />
                        </View>
                        <View style={participantProfileStyles.inputContainer}>
                            <Text style={participantProfileStyles.inputTitle}>Your Industry</Text>
                            <RNPickerSelect style={participantProfileStyles.pickerInputItem}
                                value={participantDetails.industry ? participantDetails.industry : ""}
                                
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
                        <View style={participantProfileStyles.inputContainer}>
                            <Text style={participantProfileStyles.inputTitle}>Your Email</Text>
                            <TextInput style={participantProfileStyles.inputItem} value={participantDetails.email ? participantDetails.email : ""} onChangeText={(value) => setParticipantDetails(prevValue => { return { ...prevValue, email: value } })} />
                        </View>
                        {
                            updateLoading ? <LoadingSpinner spinnerColor={colors.whiteColor} style={participantProfileStyles.spinnerStyle}  /> :
                            <CustomButton title={"Update"} containerStyle={participantProfileStyles.updateBtn} handleButtonClick={() => handleUpdateDetails("general")} />
                        }
                    </>
                }
                {
                    profileScreens.showPasswordScreen && <>
                        <ItemTitle style={participantProfileStyles.currentSelectedItem} title={"Password"} removeIcon={true} textColor={colors.blueColor1} fontSize={15} />
                        <View style={participantProfileStyles.inputContainer}>
                            <Text style={participantProfileStyles.inputTitle}>Enter Current Password</Text>
                            <TextInput style={participantProfileStyles.inputItem} value={participantDetails.oldPassword ? participantDetails.oldPassword : ""} secureTextEntry={true} onChangeText={(value) => setParticipantDetails(prevValue => { return { ...prevValue, oldPassword: value } })} />
                        </View>
                        <View style={participantProfileStyles.inputContainer}>
                            <Text style={participantProfileStyles.inputTitle}>Your New Password</Text>
                            <TextInput style={participantProfileStyles.inputItem} value={participantDetails.newPassword ? participantDetails.newPassword : ""} secureTextEntry={true} onChangeText={(value) => setParticipantDetails(prevValue => { return { ...prevValue, newPassword: value } })} />
                        </View>
                        <View style={participantProfileStyles.inputContainer}>
                            <Text style={participantProfileStyles.inputTitle}>Confirm New Password</Text>
                            <TextInput style={participantProfileStyles.inputItem} value={participantDetails.confirmNewPassword ? participantDetails.confirmNewPassword : ""} secureTextEntry={true} onChangeText={(value) => setParticipantDetails(prevValue => { return { ...prevValue, confirmNewPassword: value } })} />
                        </View>
                        { 
                            updateLoading ? <LoadingSpinner spinnerColor={colors.whiteColor} style={participantProfileStyles.spinnerStyle} /> :
                            <CustomButton title={"Update"} containerStyle={participantProfileStyles.updateBtn} handleButtonClick={() => handleUpdateDetails("password")} />
                        }
                        </>
                }
            </ScrollView>
            <ParticipantNavigationBar
                handleRoutesClick={[
                    () => navigation.navigate("Participant Dashboard"),
                    () => navigation.navigate("Participant Projects"),
                    () => navigation.navigate("Participant Wallet"),
                    () => navigation.navigate("Participant Profile"),
                ]}
            />
        </>
    )
}

const participantProfileStyles = StyleSheet.create({
    scrollContainer: {
        paddingBottom: 100,
        marginTop: StatusBar.currentHeight + 50,
    },
    profileContainerStyle: {
        width: "90%",
        marginTop: 20,
        marginBottom: 50,
    },
    backButton: {
        width: "90%",
        alignSelf: "center"
    },
    selectItem: {
        width: "90%",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 30,
        marginTop: 30,
        flexDirection: "row",
        alignSelf: "center",
    },
    currentSelectedItem: {
        backgroundColor: colors.lightBlueColor,
        borderRadius: 20,
        paddingTop: 5,
        paddingBottom: 5,
        paddingLeft: 20,
        paddingRight: 20,
        width: "auto",
        alignSelf: "flex-start",
        marginLeft: "5%",
        marginBottom: 20,
    },
    inputContainer: {
        marginBottom: 20,
        width: "90%",
        alignSelf: "center",
        marginTop: 20,
    },
    inputTitle: {
        fontFamily: "Poppins",
        fontSize: 16,
        marginBottom: 10,
    },
    inputItem: {
        backgroundColor: colors.whiteColor,
        padding: 20,
        borderRadius: 10,
    },
    pickerInputItem: {
        inputIOS: {
            backgroundColor: colors.whiteColor,
            padding: 20,
            borderRadius: 10,
        },
        inputAndroid: {
            backgroundColor: colors.whiteColor,
            padding: 20,
            borderRadius: 10,
        },
    },    
    updateBtn: {
        marginTop: 50,
        padding: 10,
    },
    spinnerStyle: {
        backgroundColor: colors.paleBlueColor,
        width: "90%",
        marginTop: 50,
        padding: 16,
        alignSelf: "center",
        borderRadius: 10,
    },
    logoutContainer: {
        width: "90%",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 100,
        flexDirection: "row",
        alignSelf: "center",
    }
})
