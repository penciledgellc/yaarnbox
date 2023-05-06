import { useEffect, useState } from "react"
import { Dimensions, FlatList, Image, Linking, Platform, RefreshControl, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native"
import RenderHTML from "react-native-render-html";
import { colors } from "../../../config/colors"
import { getUserToken } from "../../../contexts/UserContext";
import jwt_decode from "jwt-decode";
import { getPolls, getQuestionnaires, getSurveys, getTrivias } from "../../../services/userService";
import { showToast } from "../../../utils/utils";
import LoadingSpinner from "../../../components/LoadingSpinner/LoadingSpinner";
import QuanItemDataCard from "../../../components/QuanItemDataCard/QuanItemDataCard";
import BackArrowButton from "../../../components/BackArrowButton/BackArrowButton";
import Icon from '@expo/vector-icons/Ionicons';
import moment from "moment/moment";
import ParticipantNavigationBar from "../../../components/BottomNavigationBar/ParticipantNavigationBar";
import { FRONTEND_URL } from "../../../services/config";

export default QuantitativeProjectScreen = ({ navigation, route}) => {

    const [ currentProject, setCurrentProject ] = useState(null);
    const [ surveyData, setSurveyData ] = useState(false);
    const [ surveyDataLoading, setSurveyDataLoading ] = useState(true);
    const [ questionnaireData, setQuestionnaireData ] = useState([]);
    const [ questionnaireDataLoading, setQuestionnaireDataLoading ] = useState(true);
    const [ pollData, setPollData ] = useState([]);
    const [ pollDataLoading, setPollDataLoading ] = useState(true);
    const [ triviaData, setTriviaData ] = useState([]);
    const [ triviaDataLoading, setTriviaDataLoading ] = useState(true);
    const [ refreshing, setRefreshing ] = useState(false);

    useEffect( () => {

        if(!route.params || !route.params.currentProject) return

        const passedProject = route.params.currentProject;
        setCurrentProject(passedProject);

        getUserToken().then(async (token) => {
            const userDetails = jwt_decode(token);
            
            try {
                
                const surveysData = await (await getSurveys(token, `${userDetails.accountType}s`, passedProject.project)).data;
                setSurveyData(surveysData);
                setSurveyDataLoading(false);

            } catch (error) {
                showToast({ type: "info", text: error.response ? error.response.data : error.message })
            }

            try {

                const pollsData = await (await getPolls(token, `${userDetails.accountType}s`, passedProject.project)).data;
                setPollData(pollsData);
                setPollDataLoading(false);

            } catch (error) {
                showToast({ type: "info", text: error.response ? error.response.data : error.message })
            }
            
            try {

                const triviasData = await (await getTrivias(token, `${userDetails.accountType}s`, passedProject.project)).data;
                setTriviaData(triviasData);
                setTriviaDataLoading(false);

            } catch (error) {
                showToast({ type: "info", text: error.response ? error.response.data : error.message })
            }

            try {

                const questionnairesData = await (await getQuestionnaires(token, `${userDetails.accountType}s`, passedProject.project)).data;
                setQuestionnaireData(questionnairesData);
                setQuestionnaireDataLoading(false);

            } catch (error) {
                showToast({ type: "info", text: error.response ? error.response.data : error.message })
            }

        }).catch(error => {
            console.warn(error)
        })

    }, [])

    const handleRefresh = async () => {
        setRefreshing(true);
        
        const token = await getUserToken();
        if (!token || !currentProject) return setRefreshing(false);

        const userDetails = jwt_decode(token);
            
        try {
            const surveysData = await (await getSurveys(token, `${userDetails.accountType}s`, currentProject.project)).data;
            setSurveyData(surveysData);
        } catch (error) {
            showToast({ type: "info", text: error.response ? error.response.data : error.message })
        }

        try {
            const pollsData = await (await getPolls(token, `${userDetails.accountType}s`, currentProject.project)).data;
            setPollData(pollsData);
        } catch (error) {
            showToast({ type: "info", text: error.response ? error.response.data : error.message })
        }
        
        try {
            const triviasData = await (await getTrivias(token, `${userDetails.accountType}s`, currentProject.project)).data;
            setTriviaData(triviasData);
        } catch (error) {
            showToast({ type: "info", text: error.response ? error.response.data : error.message })
        }

        try {
            const questionnairesData = await (await getQuestionnaires(token, `${userDetails.accountType}s`, currentProject.project)).data;
            setQuestionnaireData(questionnairesData);
        } catch (error) {
            showToast({ type: "info", text: error.response ? error.response.data : error.message })
        }

        setRefreshing(false);
    }

    
    const handleBackButtonClick = () => navigation.navigate("Participant Projects");

    const handleParticipate = async (type, quanItem) => {
        if (!type || !quanItem) return

        // if (moment(currentProject.endDate).diff(moment(new Date()), "seconds") < 0 || moment(currentProject.endDate).diff(moment(new Date()), "seconds") === 0) return showToast({ type: "info", text: "Sorry, this project has ended" });
        
        if (type === "survey" || type === "questionnaire") {
            try {
                await Linking.openURL(FRONTEND_URL + `/user-dashboard/research/quantitative/?id=${currentProject._id}&projectId=${currentProject.project}`);
            } catch (error) {
                console.warn(error)
            }
            return
            // return navigation.navigate("Participant Take Survey", { survey: quanItem, project: currentProject })
        }
        if (type === "poll") return navigation.navigate("Participant Take Poll", { poll: quanItem, project: currentProject })
        if (type === "trivia") return navigation.navigate("Participant Take Trivia", { trivia: quanItem, project: currentProject })
    }

    return (
        <>
            <ScrollView style={quantitativeStyles.wrapper} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}>
                <View style={quantitativeStyles.container}>
                    <BackArrowButton handleBackButtonClick={handleBackButtonClick} />
                    
                    <View style={quantitativeStyles.researchTypeTitle}>
                        <Text style={quantitativeStyles.researchTypeTitleText}>Quantitative</Text>
                    </View>
                    {
                        !currentProject ? <View style={quantitativeStyles.projectDetailsContainer}>
                            <Text>Project not found</Text>
                        </View> : 
                        
                        <View style={quantitativeStyles.projectDetailsContainer}>
                            <Text style={quantitativeStyles.researchItemTitle}>{currentProject.title}</Text>
                            <View style={quantitativeStyles.researchItemTime}>
                                <Icon name="timer-outline" color={colors.blueColor1} />
                                <Text style={quantitativeStyles.researchItemTimeLeftText}>Time left: </Text>
                                <Text style={quantitativeStyles.researchItemTimeLeftText}>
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
                            <RenderHTML source={{ html: currentProject.goal }} contentWidth={Dimensions.get("window").width * 0.5} baseStyle={quantitativeStyles.researchItemGoal} />
                            <View style={quantitativeStyles.researchItem}>
                                <Text style={quantitativeStyles.researchItemInfo}>Surveys</Text>
                                {
                                    surveyDataLoading ? <LoadingSpinner spinnerColor={colors.blueColor1} /> : 
                                    surveyData.length === 0 ? <View style={quantitativeStyles.emptyResearchItem}>
                                        <Image style={quantitativeStyles.emptyResearchItemImage} source={require("../../../assets/man-and-woman.png")} />
                                        <Text>No surveys yet. Check back later</Text>
                                    </View> :
                                    <View>
                                        <FlatList 
                                            data={surveyData}
                                            pagingEnabled
                                            horizontal
                                            showsHorizontalScrollIndicator={false}
                                            renderItem={({ item }) => <QuanItemDataCard data={item} type={"Survey"} participantView={true} handleViewButtonClick={() => handleParticipate("survey", item)} />}
                                        />
                                    </View>
                                }
                            </View>
                            <View style={quantitativeStyles.researchItem}>
                                <Text style={quantitativeStyles.researchItemInfo}>Polls</Text>
                                {
                                    pollDataLoading ? <LoadingSpinner spinnerColor={colors.blueColor1} /> :
                                    pollData.length === 0 ? <View style={quantitativeStyles.emptyResearchItem}>
                                        <Image style={quantitativeStyles.emptyResearchItemImage} source={require("../../../assets/man-and-woman.png")} />
                                        <Text>No polls yet. Check back later</Text>
                                    </View> :
                                    <View>
                                        <FlatList 
                                            data={pollData}
                                            pagingEnabled
                                            horizontal
                                            showsHorizontalScrollIndicator={false}
                                            renderItem={({ item }) => <QuanItemDataCard data={item} type={"Poll"} participantView={true} handleViewButtonClick={() => handleParticipate("poll", item)} />}
                                        />
                                    </View>
                                }
                            </View>
                            <View style={quantitativeStyles.researchItem}>
                                <Text style={quantitativeStyles.researchItemInfo}>Trivias</Text>
                                {
                                    triviaDataLoading ? <LoadingSpinner spinnerColor={colors.blueColor1} /> : 
                                    triviaData.length === 0 ? <View style={quantitativeStyles.emptyResearchItem}>
                                        <Image style={quantitativeStyles.emptyResearchItemImage} source={require("../../../assets/man-and-woman.png")} />
                                        <Text>No trivias yet. Check back later</Text>
                                    </View> :
                                    <View>
                                        <FlatList 
                                            data={triviaData}
                                            pagingEnabled
                                            horizontal
                                            showsHorizontalScrollIndicator={false}
                                            renderItem={({ item }) => <QuanItemDataCard data={item} type={"Trivia"} participantView={true} handleViewButtonClick={() => handleParticipate("trivia", item)} />}
                                        />
                                    </View>
                                }
                            </View>
                            <View style={quantitativeStyles.researchItem}>
                                <Text style={quantitativeStyles.researchItemInfo}>Questionnaires</Text>
                                {
                                    questionnaireDataLoading ? <LoadingSpinner spinnerColor={colors.blueColor1} /> :
                                    questionnaireData.length === 0 ? <View style={quantitativeStyles.emptyResearchItem}>
                                        <Image style={quantitativeStyles.emptyResearchItemImage} source={require("../../../assets/man-and-woman.png")} />
                                        <Text>No questionnaires yet. Check back later</Text>
                                    </View> :
                                    <View>
                                        <FlatList 
                                            data={questionnaireData}
                                            pagingEnabled
                                            horizontal
                                            showsHorizontalScrollIndicator={false}
                                            renderItem={({ item }) => <QuanItemDataCard data={item} type={"Questionnaire"} participantView={true} handleViewButtonClick={() => handleParticipate("questionnaire", item)} />}
                                        />
                                    </View>
                                }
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

const quantitativeStyles = StyleSheet.create({
    wrapper: {
        // backgroundColor: colors.whiteColor,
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
    },
    researchItemInfo: {
        fontFamily: "Inter",
        fontSize: 16,
        lineHeight: 20,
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
    emptyResearchItem: {
        width: "100%",
        alignItems: "center",
        height: Dimensions.get("window").height * 0.4,
    },
    emptyResearchItemImage: {
        resizeMode: "contain",
        width: "100%",
        height: "80%",
        marginTop: 20,
    },  
})