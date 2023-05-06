import { useEffect, useRef, useState } from "react"
import { FlatList, Image, Platform, RefreshControl, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native"
import { getUserToken } from "../../contexts/UserContext";
import { getAllProjects, getClientAnalytics, getUserProfile } from "../../services/userService";
import jwt_decode from "jwt-decode";
import { CustomButton } from "../../components/Button/Button";
import Icon from "@expo/vector-icons/AntDesign";
import { colors } from "../../config/colors";
import ItemTitle from "../../components/ItemTitleWithInfo/ItemTitle";
import HorizontalBorder from "../../components/HorizontalBorder/HorizontalBorder";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import ChartDataItem from "../../components/ChartDataItem/ChartDataItem";
import ProjectCard from "../../components/ProjectCard/ProjectCard";
import UserGreetingItem from "../../components/UserGreetingItem/UserGreetingItem";
import ClientNavigationBar from "../../components/BottomNavigationBar/ClientNavigationBar";
import BottomSheet from "react-native-simple-bottom-sheet";

export default ClientDashboard = ({ navigation }) => {
    const [ currentUser, setCurrentUser ] = useState(null);
    const [ projects, setProjects ] = useState([]);
    const [ surveyData, setSurveyData ] = useState(null);
    const [ projectDataLoading, setProjectDataLoading ] = useState(true);
    const [ surveyDataLoading, setSurveyDataLoading ] = useState(true);
    const [ dataInsightsSlides, setDataInsightsSlides ] = useState([
        {
            type: "Bar",
            id: "edsdda-asa-s-as-as-as-a0saa",
        }, 
        {
            type: "Line",
            id: "ad-asiqweuq-asa9qw"
        }
    ])
    const [ refreshing, setRefreshing ] = useState(false);
    const [ showCreateProject, setShowCreateProject ] = useState(false);

    useEffect(() => {
        
        getUserToken().then(async (token) => {
            const userDetails = jwt_decode(token);
            try {
                const data = await (await getUserProfile(token, `${userDetails.accountType}s`)).data;
                const projectsData = await (await getAllProjects(token, `${userDetails.accountType}s`)).data;
                
                setCurrentUser(data);
                setProjects(projectsData);
                setProjectDataLoading(false);
                
                if (projectsData.length > 0) {
                    const firstQuantitativeResearch = projectsData.find(project => project.researchType === "quantitative");
                    if (!firstQuantitativeResearch) return setSurveyDataLoading(false);
                    
                    const analyticsData = await (await getClientAnalytics(token, `${userDetails.accountType}s`, firstQuantitativeResearch._id)).data;
                    const surveyData = analyticsData.surveyData.find(dataItem => dataItem.chartData.find(data => data.datasets))
                    
                    const lastAnalyticData = surveyData.chartData.find(dataItem => dataItem.datasets && dataItem.labels > 1);
                    if (!lastAnalyticData) return setSurveyDataLoading(false);
                    const currentSlides = dataInsightsSlides.slice();
                    // lastAnalyticData.legend = lastAnalyticData.datasets[0].label;
                    
                    let updatedSlides = currentSlides.map((slideData => {
                        slideData.data = lastAnalyticData;
                        return slideData
                    }))
                    console.log(updatedSlides);
                    setDataInsightsSlides(updatedSlides);
                    setSurveyData(lastAnalyticData);
                }
                setSurveyDataLoading(false);
            } catch (error) {
                console.warn(error.response.data ? error.response.data : error.message)
            }

        }).catch(error => {
            console.warn(error)
        })

    }, [])

    const handleRefresh = async () => {
        const token = await getUserToken();
        if (!token) return

        const userDetails = jwt_decode(token);
        setRefreshing(true);

        try {
            const data = await (await getUserProfile(token, `${userDetails.accountType}s`)).data;
            const projectsData = await (await getAllProjects(token, `${userDetails.accountType}s`)).data;
            
            setCurrentUser(data);
            setProjects(projectsData);
            
            if (projectsData.length > 0) {
                const firstQuantitativeResearch = projectsData.find(project => project.researchType === "quantitative");
                if (!firstQuantitativeResearch) return setRefreshing(false)
                
                const analyticsData = await (await getClientAnalytics(token, `${userDetails.accountType}s`, firstQuantitativeResearch._id)).data;
                const surveyData = analyticsData.surveyData.find(dataItem => dataItem.chartData.find(data => data.datasets))
                    
                const lastAnalyticData = surveyData.chartData.find(dataItem => dataItem.datasets && dataItem.labels > 1);
                if (!lastAnalyticData) return setRefreshing(false);
                
                const currentSlides = dataInsightsSlides.slice();
                // lastAnalyticData.legend = lastAnalyticData.datasets[0].label;
                
                let updatedSlides = currentSlides.map((slideData => {
                    slideData.data = lastAnalyticData;
                    return slideData
                }))
                setDataInsightsSlides(updatedSlides);
                setSurveyData(lastAnalyticData);
            }
            setRefreshing(false);
        } catch (error) {
            console.warn(error.response.data ? error.response.data : error.message)
            setRefreshing(false)
        }
    }

    const handleViewProject = (project) => {
        if (project.researchType === "qualitative") return navigation.navigate("Client Qualitative Project Screen", { currentProject: project });
        if (project.researchType === "quantitative") return navigation.navigate("Client Quantitative Project Screen", { currentProject: project });
    }

    const handleShowNotifications = () => {}

    return (
        <>
            <SafeAreaView style={clientDashboardStyles.container}>
                <ScrollView contentContainerStyle={clientDashboardStyles.scrollContainer} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}>
                    <UserGreetingItem user={currentUser ? currentUser.user : null} style={clientDashboardStyles.profileImageContainer} handleNotificationIconClick={handleShowNotifications} />
                    <HorizontalBorder style={clientDashboardStyles.borderStyle} />
                    <CustomButton title={"Create projects"} buttonTextColor={colors.paleBlueGreyColor} buttonTextStyle={clientDashboardStyles.createProjectBtnText} containerStyle={clientDashboardStyles.createProjectBtn} icon={<Icon name="pluscircle" color={colors.whiteColor} />} handleButtonClick={() => setShowCreateProject(!showCreateProject)} />
                    <ItemTitle title={"My projects"} />
                    {
                        projectDataLoading ? <LoadingSpinner /> :

                        projects.length === 0 ? <View style={clientDashboardStyles.projectsContainer}>
                            <Image source={require("../../assets/File.png")} />
                            <Text>No project</Text>
                        </View> :

                        <View style={clientDashboardStyles.projectsContainer}>
                            <FlatList 
                                data={projects.slice(0, 5)} 
                                contentContainerStyle={clientDashboardStyles.projectCardContainer}
                                showsHorizontalScrollIndicator={false}
                                renderItem={({ item }) => <ProjectCard project={item}handleViewButtonClick={handleViewProject}  />}
                                pagingEnabled
                                style={{ width: "100%" }}
                                keyExtractor={item => item._id}
                                horizontal
                            />
                        </View>
                    }
                    <HorizontalBorder style={clientDashboardStyles.borderStyle} />
                    <View style={clientDashboardStyles.dataInsightsContainer}>
                        <Text style={clientDashboardStyles.dataInsightText}>Data Insights</Text>
                        { surveyDataLoading && <LoadingSpinner /> }
                        {
                            surveyData && <>
                                <FlatList 
                                    data={dataInsightsSlides} 
                                    contentContainerStyle={clientDashboardStyles.chartsContainer}
                                    showsHorizontalScrollIndicator={false}
                                    renderItem={({ item }) => <ChartDataItem dataItem={item} />}
                                    pagingEnabled
                                    style={{ width: "100%" }}
                                    keyExtractor={item => item.id}
                                    horizontal
                                />
                            </>
                        }
                        {
                            !surveyData && !surveyDataLoading && <View>
                                <Text>You do not have any insights yet</Text>
                            </View>
                        }
                    </View>
                </ScrollView>
                <ClientNavigationBar 
                    handleRoutesClick={[
                        () => navigation.navigate("Client Dashboard"),
                        () => navigation.navigate("Client Projects"),
                        () => {},
                        () => navigation.navigate("Client Profile")
                    ]}
                />
            </SafeAreaView>
            {
                showCreateProject && 
                <BottomSheet 
                    isOpen 
                    visible={showCreateProject}
                    onClose={() => setShowCreateProject(!showCreateProject)}
                >
                    <View style={clientDashboardStyles.bottomSheet}>
                        <Text style={clientDashboardStyles.headingText}>Create new project</Text>
                        <Text style={clientDashboardStyles.infoText}> 
                            We've sent a special verification code to. Please check for the code and enter below.
                        </Text>
                        {/* {
                            verificationLoading ? <LoadingSpinner style={verifyStyles.loadingSpinner} /> : 
                            <CustomButton title={"Verify"} containerStyle={verifyStyles.verifyButtonContainer} handleButtonClick={handleVerifyAccount} />
                        } */}
                    </View>
                </BottomSheet>
            }
        </>
    )
}

const clientDashboardStyles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContainer: {
        paddingBottom: 150,
    },
    profileImageContainer: {
        flex: 0.1,
    },  
    createProjectBtn: {
        backgroundColor: colors.paleBlueColor,
        flexDirection: "row",
        flex: 0.08,
        marginTop: 40,
        marginBottom: 40,
    },
    createProjectBtnText: {
        fontFamily: "Poppins",
        fontWeight: Platform.OS === "android" ? "bold" : "600",
        lineHeight: 24,
        color: colors.paleBlueGreyColor,
    },
    projectsContainer: {
        width: "90%",
        alignSelf: "center",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 40,
    },
    dataInsightsContainer: {
        flex: 0.5,
        marginTop: 40,
        width: "90%",
        alignSelf: "center",
    },
    dataInsightText: {
        fontFamily: "Poppins",
        fontSize: 19.24,
        fontWeight: Platform.OS === "android" ? "normal" : "400",
        lineHeight: 28.86,
        marginBottom: 10,
    },
    chartsContainer: {

    },
    projectCardContainer: {
        marginTop: 10,
    },
    borderStyle: {
        flex: 0.01,
    }
})