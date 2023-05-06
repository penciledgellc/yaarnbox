import { useEffect, useState } from "react";
import { Platform, RefreshControl, ScrollView, Text } from "react-native"
import { getUserToken } from "../../contexts/UserContext";
import jwt_decode from "jwt-decode";
import { SafeAreaView } from "react-native-safe-area-context";
import HorizontalBorder from "../../components/HorizontalBorder/HorizontalBorder";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import { Image } from "react-native";
import { FlatList } from "react-native";
import { StyleSheet } from "react-native";
import ChartDataItem from "../../components/ChartDataItem/ChartDataItem";
import { colors } from "../../config/colors";
import { View } from "react-native";
import { getAllProjects, getUserProfile } from "../../services/userService";
import ParticipantNavigationBar from "../../components/BottomNavigationBar/ParticipantNavigationBar";
import UserGreetingItem from "../../components/UserGreetingItem/UserGreetingItem";

const walletInsightsSlides = [
    {
        id: "fjieguer-239237923-adjfisdj",
        data: {
            labels: ["Jan", "Feb", "Mar", "Apr"],
            datasets: [
                {
                    data: [-60, -20, -60, 60]
                }
            ],
        },
        type: "Line",
    }
]

export default ParticipantDashboard = ({ navigation }) => {
    const [ currentUser, setCurrentUser ] = useState(null);
    const [ projects, setProjects ] = useState([]);
    const [ projectDataLoading, setProjectDataLoading ] = useState(true);
    const [ walletsDataLoading, setWalletDataLoading ] = useState(true);
    const [ walletsData, setWalletsData ] = useState(null);
    const [ refreshing, setRefreshing ] = useState(false);

    useEffect(() => {
        
        getUserToken().then(async (token) => {
            const userDetails = jwt_decode(token);
            try {
                const data = await (await getUserProfile(token, `${userDetails.accountType}s`)).data;
                const projectsData = await (await getAllProjects(token, `${userDetails.accountType}s`)).data;
                
                setCurrentUser(data);
                setProjects(projectsData);
                setProjectDataLoading(false);

                // make api call for wallet data here
                setWalletsData({});
                setWalletDataLoading(false);

            } catch (error) {
                console.warn(error.response.data ? error.response.data : error.message)
            }

        }).catch(error => {
            console.warn(error)
        })

    }, [])

    const handleViewProject = (project) => {
        if (project.researchType === "qualitative") return navigation.navigate("Participant Qualitative Project Screen", { currentProject: project });
        if (project.researchType === "quantitative") return navigation.navigate("Participant Quantitative Project Screen", { currentProject: project });
    }

    const handleShowNotifications = () => {}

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

            // make api call for wallet data here
            setWalletsData({});
            setWalletDataLoading(false);

            setRefreshing(false);

        } catch (error) {
            console.warn(error.response.data ? error.response.data : error.message)
            setRefreshing(false);
        }
    }

    return (
        <>
            <SafeAreaView style={participantDashboardStyles.container}>
                <ScrollView contentContainerStyle={participantDashboardStyles.scrollContainer} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}>
                    <UserGreetingItem user={currentUser ? currentUser.user : null} style={participantDashboardStyles.profileImageContainer} handleNotificationIconClick={handleShowNotifications} />
                    <HorizontalBorder style={participantDashboardStyles.borderStyle} />
                    <ItemTitle title={"My research invitations"} />
                    {
                        projectDataLoading ? <LoadingSpinner spinnerColor={colors.blueColor1} style={{ marginTop: 20 }} /> :

                        projects.length === 0 ? <View style={participantDashboardStyles.projectsContainer}>
                            <Image source={require("../../assets/File.png")} />
                            <Text>No project</Text>
                        </View> :

                        <View style={participantDashboardStyles.projectsContainer}>
                            <FlatList 
                                data={projects.slice(0, 5)} 
                                contentContainerStyle={participantDashboardStyles.projectCardContainer}
                                showsHorizontalScrollIndicator={false}
                                renderItem={({ item }) => <ProjectCard project={item} handleViewButtonClick={handleViewProject} participantDashboard={true} />}
                                pagingEnabled
                                style={{ width: "100%" }}
                                keyExtractor={item => item._id}
                                horizontal
                            />
                        </View>
                    }
                    <HorizontalBorder style={participantDashboardStyles.borderStyle} />
                    <View style={participantDashboardStyles.walletInsightsContainer}>
                        <Text style={participantDashboardStyles.walletInsightText}>My earning</Text>
                        { walletsDataLoading && <LoadingSpinner spinnerColor={colors.blueColor1} style={{ marginTop: 20 }} /> }
                        {
                            walletsData && <>
                                <FlatList 
                                    data={walletInsightsSlides} 
                                    contentContainerStyle={participantDashboardStyles.chartsContainer}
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
                            !walletsData && !walletsDataLoading && <View>
                                <Text>You do not have any points yet</Text>
                            </View>
                        }
                    </View>
                </ScrollView>
                <ParticipantNavigationBar 
                    handleRoutesClick={[
                        () => navigation.navigate("Participant Dashboard"),
                        () => navigation.navigate("Participant Projects", { projects: projects }),
                        () => navigation.navigate("Participant Wallet"),
                        () => navigation.navigate("Participant Profile"),
                    ]}
                />
            </SafeAreaView>
        </>
    )
}

const participantDashboardStyles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContainer: {
        paddingBottom: 150,
    },
    profileImageContainer: {
        marginBottom: 40,
    },
    projectsContainer: {
        width: "90%",
        alignSelf: "center",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 15,
        marginBottom: -40,
    },
    walletInsightsContainer: {
        width: "90%",
        alignSelf: "center",
    },
    walletInsightText: {
        fontFamily: "Poppins",
        fontSize: 19.24,
        fontWeight: Platform.OS === "android" ? "normal" : "400",
        lineHeight: 28.86,
        marginBottom: 10,
    },
    chartsContainer: {
        marginTop: 10,
        marginBottom: 100,
    },
    projectCardContainer: {
        marginTop: 10,
    },
    borderStyle: {
        marginBottom: 30,
    }
})