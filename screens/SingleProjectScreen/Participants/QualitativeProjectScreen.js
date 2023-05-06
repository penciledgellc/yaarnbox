import { useEffect, useState } from "react"
import { Dimensions, Platform, RefreshControl, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native"
import RenderHTML from "react-native-render-html";
import { colors } from "../../../config/colors"
import { getUserToken } from "../../../contexts/UserContext";
import jwt_decode from "jwt-decode";
import { CustomButton } from "../../../components/Button/Button";
import { showToast } from "../../../utils/utils";
import BackArrowButton from "../../../components/BackArrowButton/BackArrowButton";
import Icon from '@expo/vector-icons/Ionicons';
import moment from "moment";
import ParticipantNavigationBar from "../../../components/BottomNavigationBar/ParticipantNavigationBar";

export default QualitativeProjectScreen = ({ navigation, route}) => {

    const [ currentProject, setCurrentProject ] = useState(null);
    const [ refreshing, setRefreshing ] = useState(false);

    useEffect( () => {

        if(!route.params || !route.params.currentProject) return

        const passedProject = route.params.currentProject;
        setCurrentProject(passedProject);

        getUserToken().then(async (token) => {

            const userDetails = jwt_decode(token);

        }).catch(error => {
            console.warn(error)
        })

    }, [])

    const handleJoinMeeting = () => {
        // if (moment(currentProject.startDate).diff(moment(new Date()), "seconds") < 0 || moment(currentProject.endDate).diff(moment(new Date()), "seconds") === 0) return showToast({ type: "info", text: "Sorry, this project has ended" });
        
        showToast({ type: "info", text: "Still in development" })
    }

    const handleBackButtonClick = () => navigation.navigate("Participant Projects");
    
    const handleRefresh = () => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 1500);
    }

    return (
        <>
            <ScrollView style={qualitativeStyles.wrapper} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}>
                <View style={qualitativeStyles.container}>
                    <BackArrowButton handleBackButtonClick={handleBackButtonClick} />
                    <View style={qualitativeStyles.researchTypeTitle}>
                        <Text style={qualitativeStyles.researchTypeTitleText}>Qualitative</Text>
                    </View>
                    {
                        !currentProject ? <View style={qualitativeStyles.projectDetailsContainer}>
                            <Text>Project not found</Text>
                        </View> : 
                        
                        <View style={qualitativeStyles.projectDetailsContainer}>
                            <Text style={qualitativeStyles.researchItemTitle}>{currentProject.title}</Text>
                            <View style={qualitativeStyles.researchItemTime}>
                                <Icon name="timer-outline" color={colors.blueColor1} />
                                <Text style={qualitativeStyles.researchItemTimeLeftText}>Time left: </Text>
                                <Text style={qualitativeStyles.researchItemTimeLeftText}>
                                    {
                                        moment(currentProject.endDate).diff(moment(new Date()), "days") > 0 ?
                                        moment(currentProject.endDate).diff(moment(new Date()), "days") + "days" :
                                        moment(currentProject.endDate).diff(moment(new Date()), "hours") > 0 ?
                                        moment(currentProject.endDate).diff(moment(new Date()), "hours") + "hours" :
                                        moment(currentProject.endDate).diff(moment(new Date()), "minutes") > 0 ?
                                        moment(currentProject.endDate).diff(moment(new Date()), "minutes") + "minutes" :
                                        moment(currentProject.endDate).diff(moment(new Date()), "seconds") > 0 ?
                                        moment(currentProject.endDate).diff(moment(new Date()), "seconds") + "seconds" :
                                        "Time up"
                                    }
                                </Text>
                            </View>
                            <RenderHTML source={{ html: currentProject.goal }} contentWidth={Dimensions.get("window").width * 0.5} baseStyle={qualitativeStyles.researchItemGoal} />
                            <View style={qualitativeStyles.researchItem}>
                                <Text style={qualitativeStyles.researchItemInfo}>Live Sessions</Text>
                                <CustomButton title={"Join Meeting"} containerStyle={qualitativeStyles.joinMeetingBtn} handleButtonClick={handleJoinMeeting} />
                            </View>
                        </View>
                    }
                </View>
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

const qualitativeStyles = StyleSheet.create({
    wrapper: {
        backgroundColor: colors.whiteColor,
    },
    container: {
        width: "90%",
        marginTop: StatusBar.currentHeight + 50,
        alignSelf: "center",
    },
    researchTypeTitle: {
        backgroundColor: colors.lightBlueColor,
        width: "30%",
        alignItems: "center",
        justifyContent: "center",
        padding: 10,
        borderRadius: 20,
        marginBottom: 20,
    },
    researchTypeTitleText: {
        color: colors.blueColor1,
        fontFamily: "Inter",
        fontSize: 11,
        lineHeight: 13,
        fontWeight: Platform.OS === "android" ? "bold" : "700",
    },
    researchItemTitle: {
        fontFamily: "Inter",
        fontWeight: Platform.OS === "android" ? "bold" : "600",
        fontSize: 20,
        lineHeight: 24,
    },
    researchItemGoal: {
        fontFamily: "Inter",
        fontWeight: Platform.OS === "android" ? "normal" : "400",
        fontSize: 12,
        lineHeight: 15,
        color: "rgba(0, 0, 0, 0.45)",
        marginBottom: 10,
    },
    researchItem: {
        borderWidth: 1,
        borderColor: "rgba(0, 0, 0, 0.15)",
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        height: Dimensions.get("window").height * 0.5,
        justifyContent: "center",
    },
    researchItemInfo: {
        fontFamily: "Inter",
        fontSize: 16,
        lineHeight: 20,
        marginBottom: "auto"
    },
    joinMeetingBtn: {
        marginBottom: "auto",
    },
    researchItemTime: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: "30%",
        marginTop: 6,
    },
    researchItemTimeLeftText: {
        fontFamily: "Inter",
        fontSize: 12,
        lineHeight: 15,
        color: colors.blueColor1
    },
})