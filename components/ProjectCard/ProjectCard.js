import { Dimensions, Platform, StyleSheet, Text, View } from "react-native"
import RenderHtml from 'react-native-render-html';
import { colors } from "../../config/colors"
import { CustomButton } from "../Button/Button"
import Icon from '@expo/vector-icons/FontAwesome5'

export default ProjectCard = ({ project, handleViewButtonClick, participantDashboard }) => {
    return (
        <>
            <View style={projectStyles.cardItem}>
                <Text style={projectStyles.titleText}>{project.title}</Text>
                <RenderHtml source={{ html: project.goal }} contentWidth={Dimensions.get("window").width * 0.5} />
                {
                    participantDashboard ? <>
                        <CustomButton title={"Participate"} buttonTextColor={colors.whiteColor} buttonTextStyle={projectStyles.buttonTextStyle} containerStyle={projectStyles.participantViewBtnContainer} handleButtonClick={() => handleViewButtonClick(project)} />
                        <Text style={projectStyles.rewardsTitleText}>Points</Text>
                        <View style={projectStyles.rewardsEarnedContainer}>
                            <Icon name="coins" color={colors.blueColor1} />
                            <Text>{project.rewardsEarned ? project.rewardsEarned : 0}</Text>
                        </View>
                    </> : <CustomButton title={"View"} buttonTextColor={colors.greyColor} buttonTextStyle={projectStyles.buttonTextStyle} containerStyle={projectStyles.viewBtnContainer} handleButtonClick={() => handleViewButtonClick(project)} />
                }
                
            </View>
        </>
    )
}

const projectStyles = StyleSheet.create({
    titleText: {
        fontFamily: "Poppins",
        fontStyle: "normal",
        fontSize: 19,
        lineHeight: 34,
    },
    cardItem: {
        backgroundColor: colors.whiteColor,
        width: Dimensions.get("window").width * 0.8,
        marginRight: 15,
        height: "75%",
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
    },
    goalText: {
        color: colors.blackColor,
    },
    viewBtnContainer: {
        width: "30%",
        backgroundColor: colors.lightGreyColor1,
        padding: 3,
    },
    participantViewBtnContainer: {
        backgroundColor: colors.blueColor1,
        width: "40%",
        padding: Platform.OS === "android" ? 9 : 3,
    },
    buttonTextStyle: {
        fontStyle: "normal",
        fontWeight: Platform.OS === "android" ? "normal" : "400",
        fontSize: 18,
        lineHeight: 21,
        color: Platform.OS === "android" ? colors.whiteColor : colors.greyColor,
    },
    rewardsTitleText: {
        fontFamily: "Inter",
        marginTop: 10,
        marginBottom: 10,
    },
    rewardsEarnedContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: "10%",
    }
})