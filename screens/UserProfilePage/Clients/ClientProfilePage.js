import { useEffect, useState } from "react";
import { Linking, RefreshControl, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"
import ItemTitle from "../../../components/ItemTitleWithInfo/ItemTitle";
import ProfileImageItem from "../../../components/ProfileImageItem/ProfileImageItem";
import { getUserToken } from "../../../contexts/UserContext";
import { showToast, validateEmail, yaarnboxMaxToken } from "../../../utils/utils";
import jwt_decode from "jwt-decode";
import { editUserProfile, getUserProfile } from "../../../services/userService";
import Icon from '@expo/vector-icons/MaterialIcons'
import HorizontalBorder from "../../../components/HorizontalBorder/HorizontalBorder";
import { colors } from "../../../config/colors";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ClientNavigationBar from "../../../components/BottomNavigationBar/ClientNavigationBar";
import * as DocumentPicker from 'expo-document-picker';
import { CustomButton } from "../../../components/Button/Button";
import BillingCard from "../../../components/BillingCard/BillingCard";
import { FRONTEND_URL } from "../../../services/config";

export default ClientProfilePage = ({ navigation, route }) => {
    const [ refreshing, setRefreshing ] = useState(false);
    const [ userData, setUserData ] = useState(null);
    const [ profileScreens, setProfileScreens ] = useState({
        showGeneralScreen: false,
        showPasswordScreen: false,
        showBillingScreen: false,
        showCreateAdminScreen: false,
    })
    const [ clientDetails, setClientDetails ] = useState({
        companyName: "",
        companyType: "",
        userRole: "",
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
                setUserData(data);
                setClientDetails({
                    companyName: data.companyName,
                    companyType: data.companyType,
                    email: data.user.email,
                    userRole: data.userRole,
                });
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
            setClientDetails({
                companyName: data.companyName,
                companyType: data.companyType,
                email: data.user.email,
                userRole: data.userRole,
            });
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
        setProfileScreens({ showGeneralScreen: false, showBillingScreen: false, showPasswordScreen: false, showCreateAdminScreen: false });
        switch (selection) {
            case "general":
                setProfileScreens({ showGeneralScreen: true, showBillingScreen: false, showPasswordScreen: false, showCreateAdminScreen: false });
                break;
            case "billing":
                setProfileScreens({ showGeneralScreen: false, showBillingScreen: true, showPasswordScreen: false, showCreateAdminScreen: false });
                break;
            case "password":
                setProfileScreens({ showGeneralScreen: false, showBillingScreen: false, showPasswordScreen: true, showCreateAdminScreen: false });
                break;
            case "create-admin":
                setProfileScreens({ showGeneralScreen: false, showBillingScreen: false, showPasswordScreen: false, showCreateAdminScreen: true });
                break;
            default:
                setClientDetails({
                    companyName: userData.companyName,
                    companyType: userData.companyType,
                    email: userData.user.email,
                    userRole: userData.userRole,
                });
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
                if (!validateEmail(clientDetails.email)) {
                    setUpdateLoading(false);
                    return showToast({ type: "error", text: "Please enter a valid email" })
                }

                const newProfileData = (({ companyName, companyType, userRole, email }) => ({ companyName, companyType, userRole, email }))(clientDetails);
                
                try {
                    const data = await (await editUserProfile(token, `${userDetails.accountType}s`, newProfileData)).data;
                    setUserData(data);
                    showToast({ type: "success", text: "Successfully updated details!" })
                    setUpdateLoading(false);
                } catch (error) {
                    setUpdateLoading(false);
                    showToast({ type: "error", text: error.response ? error.response.data : error.message })
                }
                setProfileScreens({ showGeneralScreen: false, showBillingScreen: false, showPasswordScreen: false, showCreateAdminScreen: false });
                break;
            case "password":
                if (!clientDetails.newPassword && !clientDetails.oldPassword && !clientDetails.confirmNewPassword) {
                    setUpdateLoading(false);
                    return setProfileScreens({ showGeneralScreen: false, showBillingScreen: false, showPasswordScreen: false, showCreateAdminScreen: false });
                }
                
                if (!clientDetails.newPassword || !clientDetails.oldPassword || !clientDetails.confirmNewPassword) {
                    setUpdateLoading(false);
                    return showToast({ type: "error", text: "Please fill all fields" })
                }

                if (clientDetails.newPassword !== clientDetails.confirmNewPassword) {
                    setUpdateLoading(false);
                    return showToast({ type: "info", text: "Passwords do not match" })
                }

                const newPasswordDetails = (({ newPassword, oldPassword }) => ({ newPassword, oldPassword }))(clientDetails);
                
                try {
                    const data = await (await editUserPassword(token, userDetails.accountType, newPasswordDetails)).data;
                    showToast({ type: "success", text: data })
                    setUpdateLoading(false);
                } catch (error) {
                    setUpdateLoading(false);
                    showToast({ type: "error", text: error.response ? error.response.data : error.message })
                }
                setProfileScreens({ showGeneralScreen: false, showBillingScreen: false, showPasswordScreen: false, showCreateAdminScreen: false });
                break;
            case "billing":
                try {
                    await Linking.openURL(FRONTEND_URL + "/client/dashboard/settings/billing")
                    setUpdateLoading(false);
                } catch (error) {
                    console.warn(error)
                    setUpdateLoading(false);
                }
                break
            case "create-admin":
                try {
                    await Linking.openURL(FRONTEND_URL + "/client/dashboard/settings/sub-account")
                    setUpdateLoading(false);
                } catch (error) {
                    console.warn(error)
                    setUpdateLoading(false);
                }
                break
            default:
                setUpdateLoading(false);
                setProfileScreens({ showGeneralScreen: false, showBillingScreen: false, showPasswordScreen: false, showCreateAdminScreen: false });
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
            <ScrollView contentContainerStyle={clientProfileStyles.scrollContainer} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}>
                {
                    (profileScreens.showGeneralScreen || profileScreens.showPasswordScreen || profileScreens.showBillingScreen || profileScreens.showCreateAdminScreen) && <>
                        <BackArrowButton style={clientProfileStyles.backButton} handleBackButtonClick={handleProfileItemClick} />
                    </>
                }
                {
                    !profileScreens.showGeneralScreen && !profileScreens.showPasswordScreen && !profileScreens.showBillingScreen && !profileScreens.showCreateAdminScreen && <>
                        <ItemTitle title={"My profile"} />
                        <ProfileImageItem style={clientProfileStyles.profileContainerStyle} userImage={userData ? userData.image : null} userName={userData ? userData.user.name : ""} handleProfileImageClick={handleProfileImageClick} />
                    </>
                }
                {
                    !profileScreens.showGeneralScreen && !profileScreens.showPasswordScreen && !profileScreens.showBillingScreen && !profileScreens.showCreateAdminScreen && <>
                        <TouchableOpacity style={clientProfileStyles.selectItem} onPress={() => handleProfileItemClick("general")}>
                            <Text>General</Text>
                            <Icon name="keyboard-arrow-right" style={{ fontSize: 20 }} />
                        </TouchableOpacity>
                        <HorizontalBorder style={{ borderBottomColor: colors.greyColor }} />
                        <TouchableOpacity style={clientProfileStyles.selectItem} onPress={() => handleProfileItemClick("password")}>
                            <Text>Password</Text>
                            <Icon name="keyboard-arrow-right" style={{ fontSize: 20 }} />
                        </TouchableOpacity>
                        <HorizontalBorder style={{ borderBottomColor: colors.greyColor }} />
                        <TouchableOpacity style={clientProfileStyles.selectItem} onPress={() => handleProfileItemClick("billing")}>
                            <Text>Billing</Text>
                            <Icon name="keyboard-arrow-right" style={{ fontSize: 20 }} />
                        </TouchableOpacity>
                        <HorizontalBorder style={{ borderBottomColor: colors.greyColor }} />
                        <TouchableOpacity style={clientProfileStyles.selectItem} onPress={() => handleProfileItemClick("create-admin")}>
                            <Text>Create Admin</Text>
                            <Icon name="keyboard-arrow-right" style={{ fontSize: 20 }} />
                        </TouchableOpacity>
                        <HorizontalBorder style={{ borderBottomColor: colors.greyColor }} />
                        <TouchableOpacity style={clientProfileStyles.logoutContainer} onPress={handleLogoutBtnClick}>
                            <Text style={{ color: colors.redColor }}>Logout</Text>
                            <Icon name="logout" style={{ fontSize: 20 }} color={colors.redColor} />
                        </TouchableOpacity>
                    </>
                }
                {
                    profileScreens.showGeneralScreen && <>
                        <ItemTitle style={clientProfileStyles.currentSelectedItem} title={"General"} removeIcon={true} textColor={colors.blueColor1} fontSize={15} />
                        <View style={clientProfileStyles.inputContainer}>
                            <Text style={clientProfileStyles.inputTitle}>Your Company Name</Text>
                            <TextInput style={clientProfileStyles.inputItem} value={clientDetails.companyName ? clientDetails.companyName : ""} onChangeText={(value) => setClientDetails(prevValue => { return { ...prevValue, companyName: value } })} />
                        </View>
                        <View style={clientProfileStyles.inputContainer}>
                            <Text style={clientProfileStyles.inputTitle}>Your Industry</Text>
                            <TextInput style={clientProfileStyles.inputItem} value={clientDetails.companyType ? clientDetails.companyType : ""} onChangeText={(value) => setClientDetails(prevValue => { return { ...prevValue, companyType: value } })} />
                        </View>
                        <View style={clientProfileStyles.inputContainer}>
                            <Text style={clientProfileStyles.inputTitle}>Your Job/Role</Text>
                            <TextInput style={clientProfileStyles.inputItem} value={clientDetails.userRole ? clientDetails.userRole : ""} onChangeText={(value) => setClientDetails(prevValue => { return { ...prevValue, userRole: value } })} />
                        </View>
                        <View style={clientProfileStyles.inputContainer}>
                            <Text style={clientProfileStyles.inputTitle}>Email</Text>
                            <TextInput style={clientProfileStyles.inputItem} value={clientDetails.email ? clientDetails.email : ""} onChangeText={(value) => setClientDetails(prevValue => { return { ...prevValue, email: value } })} />
                        </View>
                        { 
                            updateLoading ? <LoadingSpinner spinnerColor={colors.whiteColor} style={clientProfileStyles.spinnerStyle} /> :
                            <CustomButton title={"Update"} containerStyle={clientProfileStyles.updateBtn} handleButtonClick={() => handleUpdateDetails("general")} />
                        }
                        </>
                }
                {
                    profileScreens.showPasswordScreen && <>
                        <ItemTitle style={clientProfileStyles.currentSelectedItem} title={"Password"} removeIcon={true} textColor={colors.blueColor1} fontSize={15} />
                        <View style={clientProfileStyles.inputContainer}>
                            <Text style={clientProfileStyles.inputTitle}>Enter Current Password</Text>
                            <TextInput style={clientProfileStyles.inputItem} value={clientDetails.oldPassword ? clientDetails.oldPassword : ""} secureTextEntry={true} onChangeText={(value) => setClientDetails(prevValue => { return { ...prevValue, oldPassword: value } })} />
                        </View>
                        <View style={clientProfileStyles.inputContainer}>
                            <Text style={clientProfileStyles.inputTitle}>Your New Password</Text>
                            <TextInput style={clientProfileStyles.inputItem} value={clientDetails.newPassword ? clientDetails.newPassword : ""} secureTextEntry={true} onChangeText={(value) => setClientDetails(prevValue => { return { ...prevValue, newPassword: value } })} />
                        </View>
                        <View style={clientProfileStyles.inputContainer}>
                            <Text style={clientProfileStyles.inputTitle}>Confirm New Password</Text>
                            <TextInput style={clientProfileStyles.inputItem} value={clientDetails.confirmNewPassword ? clientDetails.confirmNewPassword : ""} secureTextEntry={true} onChangeText={(value) => setClientDetails(prevValue => { return { ...prevValue, confirmNewPassword: value } })} />
                        </View>
                        { 
                            updateLoading ? <LoadingSpinner spinnerColor={colors.whiteColor} style={clientProfileStyles.spinnerStyle} /> :
                            <CustomButton title={"Update"} containerStyle={clientProfileStyles.updateBtn} handleButtonClick={() => handleUpdateDetails("password")} />
                        }
                        </>
                }
                {
                    profileScreens.showBillingScreen && <>
                        <ItemTitle style={clientProfileStyles.currentSelectedItem} title={"Billing"} removeIcon={true} textColor={colors.blueColor1} fontSize={15} />
                        <BillingCard plan={"Basic"} style={clientProfileStyles.billingCard} planActive={userData.isPaid ? userData.isPaid : null} />
                        { 
                            updateLoading ? <LoadingSpinner spinnerColor={colors.whiteColor} style={clientProfileStyles.spinnerStyle} /> :
                            <CustomButton title={"Upgrade"} containerStyle={clientProfileStyles.updateBtn} handleButtonClick={() => handleUpdateDetails("billing")} />
                        }
                        </>
                }
                {
                    profileScreens.showCreateAdminScreen && <>
                        <ItemTitle style={clientProfileStyles.currentSelectedItem} title={"Create Admin"} removeIcon={true} textColor={colors.blueColor1} fontSize={15} />
                        { 
                            updateLoading ? <LoadingSpinner spinnerColor={colors.whiteColor} style={clientProfileStyles.spinnerStyle} /> :
                            <CustomButton title={"Update"} containerStyle={clientProfileStyles.updateBtn} handleButtonClick={() => handleUpdateDetails("create-admin")} />
                        }
                        </>
                }
            </ScrollView>
            <ClientNavigationBar
                handleRoutesClick={[
                    () => navigation.navigate("Client Dashboard"),
                    () => navigation.navigate("Client Projects"),
                    () => {},
                    () => navigation.navigate("Client Profile"),
                ]}
            />
        </>
    )
}

const clientProfileStyles = StyleSheet.create({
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
    },
    billingCard: {
        width: "90%",
        alignSelf: "center",
        marginTop: 20,
    }
})
