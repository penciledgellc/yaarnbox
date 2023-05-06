import React, { useEffect, useState } from "react"
import { Dimensions, FlatList, Image, RefreshControl, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native"
import ParticipantNavigationBar from "../../../components/BottomNavigationBar/ParticipantNavigationBar"
import LoadingSpinner from "../../../components/LoadingSpinner/LoadingSpinner";
import ProjectCard from "../../../components/ProjectCard/ProjectCard";
import { colors } from "../../../config/colors";
import { getUserToken } from "../../../contexts/UserContext";
import jwt_decode from "jwt-decode";
import ItemTitle from "../../../components/ItemTitleWithInfo/ItemTitle";
import { getAllProjects } from "../../../services/userService";

export default ParticipantsProjectScreen = ({ navigation, route }) => {
    const [ projectDataLoading, setProjectDataLoading ] = useState(true);
    const [ projects, setProjects ] = useState([]);
    const [ refreshing, setRefreshing ] = useState(false);

    useEffect(() => {

        if(!route.params || !route.params.projects) {

            getUserToken().then(async (token) => {
                const userDetails = jwt_decode(token);
                setProjectDataLoading(true)
                
                try {
                    const projectsData = await (await getAllProjects(token, `${userDetails.accountType}s`)).data;
                    
                    setProjects(projectsData);
                    setProjectDataLoading(false);
    
                } catch (error) {
                    console.warn(error.response.data ? error.response.data : error.message);
                    setProjectDataLoading(false)
                }
    
            }).catch(error => {
                console.warn(error);
            })
    
            return
        }

        const passedProjects = route.params.projects;
        setProjects(passedProjects);
        setProjectDataLoading(false);

    }, [])

    const handleViewProject = (project) => {
        if (project.researchType === "qualitative") return navigation.navigate("Participant Qualitative Project Screen", { currentProject: project });
        if (project.researchType === "quantitative") return navigation.navigate("Participant Quantitative Project Screen", { currentProject: project });
    }

    const handleRefresh = async () => {
        setRefreshing(true);
        
        const token = await getUserToken();
        if (!token) return setRefreshing(false);

        const userDetails = jwt_decode(token);
        
        try {

            const projectsData = await (await getAllProjects(token, `${userDetails.accountType}s`)).data;
            setProjects(projectsData);
            setRefreshing(false);

        } catch (error) {
            console.warn(error.response.data ? error.response.data : error.message);
            setRefreshing(false);
        }   
    }

    return (
        <>
            <ScrollView contentContainerStyle={participantProjectsStyles.scrollContainer} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}>
                <ItemTitle title={"My research invitations"} />
                {
                    projectDataLoading ? <LoadingSpinner spinnerColor={colors.blueColor1} style={{ marginTop: 20 }} /> :

                    projects.length === 0 ? <View style={participantProjectsStyles.projectsContainer}>
                        <Image source={require("../../../assets/File.png")} />
                        <Text>No project</Text>
                    </View> :

                    <>
                        {
                            React.Children.toArray(projects.map(project => {
                                return <View style={participantProjectsStyles.projectCardContainer}>
                                    <ProjectCard project={project} handleViewButtonClick={handleViewProject} participantDashboard={true} />
                                </View> 
                            }))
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

const participantProjectsStyles = StyleSheet.create({
    scrollContainer: {
        paddingBottom: 100,
        marginTop: StatusBar.currentHeight + 50,
    },
    projectsContainer: {
        marginTop: 40,
        alignSelf: "center",
    },
    projectCardContainer: {
        flex: 1,
        backgroundColor: colors.whiteColor,
        padding: 20,
        marginTop: 40,
        marginBottom: 10,
        width: "100%",
        height: "140%",
        alignSelf: "center",
        alignItems: "center",
        justifyContent: "center",
        width: "90%",
        borderRadius: 10,
    },
})