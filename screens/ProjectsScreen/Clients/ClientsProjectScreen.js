import React, { useEffect, useState } from "react"
import { Image, RefreshControl, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native"
import LoadingSpinner from "../../../components/LoadingSpinner/LoadingSpinner";
import ProjectCard from "../../../components/ProjectCard/ProjectCard";
import { colors } from "../../../config/colors";
import { getUserToken } from "../../../contexts/UserContext";
import jwt_decode from "jwt-decode";
import ItemTitle from "../../../components/ItemTitleWithInfo/ItemTitle";
import { getAllProjects } from "../../../services/userService";
import ClientNavigationBar from "../../../components/BottomNavigationBar/ClientNavigationBar";

export default ClientsProjectsScreen = ({ navigation, route }) => {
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
        if (project.researchType === "qualitative") return navigation.navigate("Client Qualitative Project Screen", { currentProject: project });
        if (project.researchType === "quantitative") return navigation.navigate("Client Quantitative Project Screen", { currentProject: project });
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
            <ScrollView contentContainerStyle={clientProjectsStyles.scrollContainer} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}>
                <ItemTitle title={"My projects"} />
                {
                    projectDataLoading ? <LoadingSpinner spinnerColor={colors.blueColor1} style={{ marginTop: 20 }} /> :

                    projects.length === 0 ? <View style={clientProjectsStyles.projectsContainer}>
                        <Image source={require("../../../assets/File.png")} />
                        <Text>No project</Text>
                    </View> :

                    <>
                        {
                            React.Children.toArray(projects.map(project => {
                                return <View style={clientProjectsStyles.projectCardContainer}>
                                    <ProjectCard project={project} handleViewButtonClick={handleViewProject} />
                                </View> 
                            }))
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

const clientProjectsStyles = StyleSheet.create({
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