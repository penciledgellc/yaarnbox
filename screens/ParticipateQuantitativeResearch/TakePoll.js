import { useEffect, useState } from "react"
import { StatusBar, StyleSheet, Text, View } from "react-native"
import BackArrowButton from "../../components/BackArrowButton/BackArrowButton"
import RNPickerSelect from 'react-native-picker-select'
import { colors } from "../../config/colors";
import { CustomButton } from "../../components/Button/Button";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import { participantSubmitPoll } from "../../services/userService";
import { getUserToken } from "../../contexts/UserContext";
import jwt_decode from "jwt-decode";
import { showToast } from "../../utils/utils";

export default TakePoll = ({ navigation, route }) => {
    const [ currentPoll, setCurrentPoll ] = useState(null);
    const [ currentProject, setCurrentProject ] = useState(null);
    const [ question, setQuestion ] = useState(null);
    const [ answer, setAnswer ] = useState(null);
    const [ submitLoading, setSubmitLoading ] = useState(false);

    useEffect( () => {

        if(!route.params || !route.params.poll || !route.params.project) return

        const passedPoll = route.params.poll;
        const passedProject = route.params.project;

        if (passedPoll.answered) return navigation.navigate("Participant Quantitative Project Screen", { currentProject: currentProject })

        setCurrentPoll(passedPoll);
        setCurrentProject(passedProject);
        setQuestion(passedPoll.refToClientPollQuestions);

    }, [])

    const handleBackBtnClick = () => {
        if (!currentProject) return
        navigation.navigate("Participant Quantitative Project Screen", { currentProject: currentProject })
    }

    const handleSubmitPoll = async () => {

        if (!answer) return
        
        const token = await getUserToken();
        if (!token) return

        const userDetails = jwt_decode(token);
        setSubmitLoading(true);
        
        try {
            
            const data = await (await participantSubmitPoll(token, `${userDetails.accountType}s`, question, { pollOptionId: answer })).data
            currentPoll.answered = true;
            showToast({ type: "success", text: data });
            navigation.navigate("Participant Quantitative Project Screen", { currentProject: currentProject });

        } catch (error) {

            showToast({ type: "info", text: error.response ? error.response.data : error.message })
            setSubmitLoading(false)
        }
    }

    return (
        <>
            <View style={takePollStyles.container}>
                <BackArrowButton handleBackButtonClick={handleBackBtnClick} />
                {
                    !currentPoll ? <Text>Poll not found</Text> :
                    <View style={takePollStyles.pollItemWrapper}>
                        <Text style={takePollStyles.title}>{currentPoll.title}</Text>
                        <View style={takePollStyles.pollItemContainer}>
                            <RNPickerSelect style={takePollStyles.surveyItemQuestion}
                                onValueChange={(value) => setAnswer(value)} 
                                items={currentPoll.polls.map(poll => {
                                    let optionObj = {
                                        key: poll.refToClientPollQuestions,
                                        label: poll.pollChoice.pollOption,
                                        value: poll.refToClientPollQuestions,
                                    }
                                    return optionObj
                                })}
                                value={answer ? answer : ""}
                            />
                        </View>
                        {
                            submitLoading ? <LoadingSpinner spinnerColor={colors.whiteColor} style={takePollStyles.spinnerStyle} /> : 
                            <CustomButton title={"Submit"} containerStyle={takePollStyles.submitBtn} handleButtonClick={handleSubmitPoll} />
                        }
                    </View>
                }
            </View>
        </>
    )
}

const takePollStyles = StyleSheet.create({
    container: {
        marginTop: StatusBar.currentHeight + 50,
        width: "90%",
        alignSelf: "center",
    },
    title: {
        fontSize: 20,
        marginBottom: 20,
    },
    pollItemWrapper: {
        backgroundColor: colors.whiteColor,
        paddingLeft: 20,
        paddingRight: 20,
        paddingTop: 30,
        paddingBottom: 30,
        borderRadius: 10,
    },
    pollItemContainer: {
        marginTop: 10,
        marginBottom: 20,
    }, 
    spinnerStyle: {
        padding: 12,
        backgroundColor: colors.blueColor2,
        borderRadius: 10,
    },
    submitBtn: {
        width: "100%",
        padding: 4,
    },
})