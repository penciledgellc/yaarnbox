import { useEffect, useState } from "react"
import { FlatList, StatusBar, StyleSheet, Text, View } from "react-native"
import BackArrowButton from "../../components/BackArrowButton/BackArrowButton"
import RNPickerSelect from 'react-native-picker-select'
import { colors } from "../../config/colors";
import { CustomButton } from "../../components/Button/Button";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import { getUserToken } from "../../contexts/UserContext";
import jwt_decode from "jwt-decode";
import { showToast } from "../../utils/utils";
import { participantSubmitTrivia } from "../../services/userService";

export default TakeTrivia = ({ navigation, route }) => {
    const [ currentTrivia, setCurrentTrivia ] = useState(null);
    const [ currentProject, setCurrentProject ] = useState(null);
    const [ answers, setAnswers ] = useState([]);
    const [ submitLoading, setSubmitLoading ] = useState(false);
    
    useEffect( () => {

        if(!route.params || !route.params.trivia || !route.params.project) return

        const passedTrivia = route.params.trivia;
        const passedProject = route.params.project;

        if (passedTrivia.answered) return navigation.navigate("Participant Quantitative Project Screen", { currentProject: currentProject })

        const totalAnswers = passedTrivia.questions.map(answer => "");
        
        setCurrentTrivia(passedTrivia);
        setCurrentProject(passedProject);
        setAnswers(totalAnswers);
        
    }, [])

    const handleBackBtnClick = () => {
        if (!currentProject) return
        navigation.navigate("Participant Quantitative Project Screen", { currentProject: currentProject })
    }

    const handleSubmitTrivia = async () => {
        if (answers.every(answer => answer === "")) return showToast({ type: "info", text: "You are not done yet!" })
        
        const token = await getUserToken();
        if (!token) return

        const userDetails = jwt_decode(token);
        setSubmitLoading(true);
        
        try {
            
            const data = await (await participantSubmitTrivia(token, `${userDetails.accountType}s`, currentTrivia.refToClientTriviaQuestions, { answers: answers })).data;
            currentTrivia.answered = true;
            showToast({ type: "success", text: data });
            navigation.navigate("Participant Quantitative Project Screen", { currentProject: currentProject });

        } catch (error) {
            showToast({ type: "info", text: error.response ? error.response.data : error.message })
            setSubmitLoading(false)
        }
    }

    const TriviaItem = ({ data, dataIndex }) => {
        if (!data.questions || !data.questions.options) return <></>

        const handleChange = (dataIndex, value) => {
            const currentAnswers = answers.slice();

            currentAnswers[dataIndex] = value;
            setAnswers(currentAnswers);
        }

        return (
            <View style={takeTriviaStyles.questionContainer}>
                <Text style={takeTriviaStyles.triviaItemTitle}>{data.questions.text}</Text>
                <RNPickerSelect style={takeTriviaStyles.triviaItemQuestion}
                    onValueChange={(value) => handleChange(dataIndex, value)} 
                    items={data.questions.options.map((option, index) => {
                        let optionObj = {
                            key: "fdijf%1" + index + Math.random(),
                            label: option,
                            value: option,
                        }
                        return optionObj
                    })}
                    value={answers[dataIndex]}
                />
            </View>
        )
    }

    return (
        <>
            <View style={takeTriviaStyles.container}>
                <BackArrowButton handleBackButtonClick={handleBackBtnClick} />
                {
                    !currentTrivia ? <Text>Trivia not found</Text> :
                    <View style={takeTriviaStyles.triviaItemWrapper}>
                        <Text style={takeTriviaStyles.title}>{currentTrivia.title}</Text>
                        <View style={takeTriviaStyles.triviaItemContainer}>
                            <FlatList 
                                data={currentTrivia.questions}
                                showsHorizontalScrollIndicator={false}
                                renderItem={({ item, index }) => <TriviaItem data={item} dataIndex={index} />}
                            />
                        </View>
                        {
                            submitLoading ? <LoadingSpinner spinnerColor={colors.whiteColor} style={takeTriviaStyles.spinnerStyle} /> : 
                            <CustomButton title={"Submit"} containerStyle={takeTriviaStyles.submitBtn} handleButtonClick={handleSubmitTrivia} />
                        }
                    </View>
                }
            </View>
        </>
    )
}

const takeTriviaStyles = StyleSheet.create({
    container: {
        marginTop: StatusBar.currentHeight + 50,
        width: "90%",
        alignSelf: "center",
    },
    title: {
        fontSize: 20,
        marginBottom: 20,
    },
    triviaItemWrapper: {
        backgroundColor: colors.whiteColor,
        paddingLeft: 20,
        paddingRight: 20,
        paddingTop: 30,
        paddingBottom: 30,
        borderRadius: 10,
    },
    triviaItemContainer: {
        marginTop: 10,
        marginBottom: 20,
    }, 
    questionContainer: {
        marginBottom: 20,
    },
    triviaItemTitle: {
        marginTop: 10,
        marginBottom: 20,
    },
    triviaItemQuestion: {},
    spinnerStyle: {
        padding: 12,
        backgroundColor: colors.blueColor2,
        borderRadius: 10,
    },
    submitBtn: {
        width: "100%",
        padding: 4,
    },
    childQuestionContainer: {
        transform: [{ scale: 0 }],
        height: 0,
    }
})