import { useCallback, useEffect, useRef, useState } from "react"
import { findNodeHandle, TextInput, TouchableOpacity } from "react-native";
import { FlatList, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native"
import MultiSelect from "react-native-multiple-select";
import BackArrowButton from "../../components/BackArrowButton/BackArrowButton"
import RNPickerSelect from 'react-native-picker-select'
import { colors } from "../../config/colors";
import * as DocumentPicker from 'expo-document-picker';
import { CustomButton } from "../../components/Button/Button";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";

export default TakeSurvey = ({ navigation, route }) => {
    const [ currentSurvey, setCurrentSurvey ] = useState(null);
    const [ currentProject, setCurrentProject ] = useState(null);
    const [ questions, setQuestions ] = useState([]);
    const [ answers, setAnswers ] = useState([]);
    const [ submitLoading, setSubmitLoading ] = useState(false);
    const childQuestionsRef = useRef([]);
    const questionsIdRef = useRef([]);

    const addToRefsArray = (elem, questionId, refArrayToAddTo) => {
        if (elem && !refArrayToAddTo.current.includes(elem)) refArrayToAddTo.current.push(elem);
        if (questionId && !questionsIdRef.current.includes(questionId)) questionsIdRef.current.push(questionId);
    }

    useEffect( () => {

        if(!route.params || !route.params.survey || !route.params.project) return

        const passedSurvey = route.params.survey;
        const passedProject = route.params.project;

        if (passedSurvey.answered) return navigation.navigate("Participant Quantitative Project Screen", { currentProject: currentProject })

        const totalQuestions = passedSurvey.questions.map(question => question._id);
        const totalAnswers = passedSurvey.questions.map(question => "");
        
        setCurrentSurvey(passedSurvey);
        setCurrentProject(passedProject);
        setAnswers(totalAnswers);
        setQuestions(totalQuestions);

    }, [])

    const handleBackBtnClick = () => {
        if (!currentProject) return
        navigation.navigate("Participant Quantitative Project Screen", { currentProject: currentProject })
    }

    const handleSubmitSurvey = async () => {
        // setSubmitLoading(true);
        // currentSurvey.answered = true;
        // setTimeout(() => setSubmitLoading(false), 3000);
    
        // navigation.navigate("Participant Quantitative Project Screen", { currentProject: currentProject })
    }

    const showChildRef = useCallback((index, height, scale) => {
        childQuestionsRef.current[index].setNativeProps({
            height: height,
            transform: [{ scale: scale }],
        })
    })

    const SurveyItem = ({ data, dataIndex }) => {
        if (!data) return <></>

        const handleUpload = (type) => {
            if (type === "image") {
                const res = DocumentPicker.getDocumentAsync({
                    type: "image/*"
                })
                return
            }
            if (type === "audio") {
                const res = DocumentPicker.getDocumentAsync({
                    type: "audio/*"
                })
                return
            }
            if (type === "video") {
                const res = DocumentPicker.getDocumentAsync({
                    type: "video/*"
                })
                return
            }
            
            const res = DocumentPicker.getDocumentAsync({
                type: "*/*"
            })
        }

        const handleChange = (dataIndex, value, question) => {
            const currentAnswers = answers.slice();

            currentAnswers[dataIndex] = value;
            setAnswers(currentAnswers);

            if (!data.hasChildQuestion) return

            const childQuestionRefToViewIndex = questionsIdRef.current.findIndex(ref => ref === data.childQuestionId);
            // console.log(childQuestionRefToViewIndex)
            // console.log(childQuestionsRef)
            // const viewI = childQuestionsRef[childQuestionRefToViewIndex]
            // console.log(viewI)

            showChildRef(childQuestionRefToViewIndex, 70, 1)
            // const foundView = findNodeHandle()
            // findNodeHandle()
            // console.log(childQuestionsRef.current)
        }

        if (data.isChildQuestion) return (
            <View ref={(elem) => addToRefsArray(elem, data._id, childQuestionsRef)} style={Object.assign({}, takeSurveyStyles.questionContainer, takeSurveyStyles.childQuestionContainer)}>
                {
                    data.type === "singleOpen" ? <>
                        <Text style={takeSurveyStyles.surveyItemTitle}>{data.text}</Text>
                        <TextInput style={takeSurveyStyles.surveyItemQuestion} onChangeText={(value) => handleChange(dataIndex, value, data)} value={answers[dataIndex]} />
                    </> : 

                    data.type === "multipleOpen" ? <>
                        <Text style={takeSurveyStyles.surveyItemTitle}>{data.text}</Text>
                        <TextInput style={takeSurveyStyles.surveyItemQuestion} multiline={true} onChangeText={(value) => handleChange(dataIndex, value, data)} value={answers[dataIndex]} />
                    </> : 
                    
                    data.type === "singleChoice" ? <>
                        <Text style={takeSurveyStyles.surveyItemTitle}>{data.text}</Text>
                        <RNPickerSelect style={takeSurveyStyles.surveyItemQuestion}
                            onValueChange={(value) => handleChange(dataIndex, value)} 
                            items={data.options.map((option, index) => {
                                let optionObj = {
                                    key: "fdijf%1" + index + Math.random(),
                                    label: option,
                                    value: option,
                                }
                                return optionObj
                            })}
                            value={answers[dataIndex]}
                        />
                    </> :

                    data.type === "multipleChoice" ? <>
                        <Text style={takeSurveyStyles.surveyItemTitle}>{data.text}</Text>
                        <View>
                        <MultiSelect
                            hideTags
                            items={data.options.map((option, index) => {
                                let optionObj = {
                                    id: "fdijf%1" + index + Math.random(),
                                    name: option,
                                }
                                return optionObj
                            })}
                            uniqueKey="name"
                            displayKey="name"
                            selectedItems={answers[dataIndex] === "" ? [] : answers[dataIndex]}
                            onSelectedItemsChange={(items) => handleChange(dataIndex, items, data)}
                            style={takeSurveyStyles.surveyItemQuestion}
                            hideSubmitButton
                        />
                        </View>
                        
                    </> :

                    data.type === "upload" ? <>
                        <TouchableOpacity onPress={() => handleUpload(dataIndex, data.uploadType)}>
                            <Text style={takeSurveyStyles.surveyItemTitle}>{data.text}</Text>
                        </TouchableOpacity>
                    </> :
                    
                    data.type === "rating" ? <>
                        <Text style={takeSurveyStyles.surveyItemTitle}>{data.text}</Text>
                        <RNPickerSelect 
                            onValueChange={(value) => console.log(value)} 
                            items={[
                                { label: 1, value: 1 },
                                { label: 2, value: 2 },
                                { label: 3, value: 3 },
                                { label: 4, value: 4 },
                                { label: 5, value: 5 },
                            ]}
                            value={answers[dataIndex]}
                            style={takeSurveyStyles.surveyItemQuestion}
                        />
                    </> :
                    
                    data.type === "number" ? <>
                        <Text style={takeSurveyStyles.surveyItemTitle} onChangeText={(value) => handleChange(dataIndex, value, data)} value={answers[dataIndex]}>{data.text}</Text>
                        <TextInput keyboardType={"numeric"} style={takeSurveyStyles.surveyItemQuestion} />
                    </> :
                    
                    <></>
                }
            </View>
        )

        return (
            <View style={takeSurveyStyles.questionContainer}>
                {
                    data.type === "singleOpen" ? <>
                        <Text style={takeSurveyStyles.surveyItemTitle}>{data.text}</Text>
                        <TextInput style={takeSurveyStyles.surveyItemQuestion} onChangeText={(value) => handleChange(dataIndex, value, data)} value={answers[dataIndex]} />
                    </> : 

                    data.type === "multipleOpen" ? <>
                        <Text style={takeSurveyStyles.surveyItemTitle}>{data.text}</Text>
                        <TextInput style={takeSurveyStyles.surveyItemQuestion} multiline={true} onChangeText={(value) => handleChange(dataIndex, value, data)} value={answers[dataIndex]} />
                    </> : 
                    
                    data.type === "singleChoice" ? <>
                        <Text style={takeSurveyStyles.surveyItemTitle}>{data.text}</Text>
                        <RNPickerSelect style={takeSurveyStyles.surveyItemQuestion}
                            onValueChange={(value) => handleChange(dataIndex, value)} 
                            items={data.options.map((option, index) => {
                                let optionObj = {
                                    key: "fdijf%1" + index + Math.random(),
                                    label: option,
                                    value: option,
                                }
                                return optionObj
                            })}
                            value={answers[dataIndex]}
                        />
                    </> :

                    data.type === "multipleChoice" ? <>
                        <Text style={takeSurveyStyles.surveyItemTitle}>{data.text}</Text>
                        <View>
                        <MultiSelect
                            hideTags
                            items={data.options.map((option, index) => {
                                let optionObj = {
                                    id: "fdijf%1" + index + Math.random(),
                                    name: option,
                                }
                                return optionObj
                            })}
                            uniqueKey="name"
                            displayKey="name"
                            selectedItems={answers[dataIndex] === "" ? [] : answers[dataIndex]}
                            onSelectedItemsChange={(items) => handleChange(dataIndex, items, data)}
                            style={takeSurveyStyles.surveyItemQuestion}
                            hideSubmitButton
                        />
                        </View>
                        
                    </> :

                    data.type === "upload" ? <>
                        <TouchableOpacity onPress={() => handleUpload(dataIndex, data.uploadType)}>
                            <Text style={takeSurveyStyles.surveyItemTitle}>{data.text}</Text>
                        </TouchableOpacity>
                    </> :
                    
                    data.type === "rating" ? <>
                        <Text style={takeSurveyStyles.surveyItemTitle}>{data.text}</Text>
                        <RNPickerSelect 
                            onValueChange={(value) => console.log(value)} 
                            items={[
                                { label: 1, value: 1 },
                                { label: 2, value: 2 },
                                { label: 3, value: 3 },
                                { label: 4, value: 4 },
                                { label: 5, value: 5 },
                            ]}
                            value={answers[dataIndex]}
                            style={takeSurveyStyles.surveyItemQuestion}
                        />
                    </> :
                    
                    data.type === "number" ? <>
                        <Text style={takeSurveyStyles.surveyItemTitle} onChangeText={(value) => handleChange(dataIndex, value, data)} value={answers[dataIndex]}>{data.text}</Text>
                        <TextInput keyboardType={"numeric"} style={takeSurveyStyles.surveyItemQuestion} />
                    </> :
                    
                    <></>
                }
            </View>
        )
    }

    return (
        <>
            <View style={takeSurveyStyles.container}>
                <BackArrowButton handleBackButtonClick={handleBackBtnClick} />
                {
                    !currentSurvey ? <Text>Survey not found</Text> :
                    <View style={takeSurveyStyles.surveyItemWrapper}>
                        <Text style={takeSurveyStyles.title}>{currentSurvey.title}</Text>
                        <View style={takeSurveyStyles.surveyItemContainer}>
                            <FlatList 
                                data={currentSurvey.questions}
                                showsHorizontalScrollIndicator={false}
                                renderItem={({ item, index }) => <SurveyItem data={item} dataIndex={index} />}
                            />
                        </View>
                        {
                            submitLoading ? <LoadingSpinner spinnerColor={colors.whiteColor} style={takeSurveyStyles.spinnerStyle} /> : 
                            <CustomButton title={"Submit"} containerStyle={takeSurveyStyles.submitBtn} handleButtonClick={handleSubmitSurvey} />
                        }
                    </View>
                }
            </View>
        </>
    )
}

const takeSurveyStyles = StyleSheet.create({
    container: {
        marginTop: StatusBar.currentHeight + 50,
        width: "90%",
        alignSelf: "center",
    },
    title: {
        fontSize: 20,
        marginBottom: 20,
    },
    surveyItemWrapper: {
        backgroundColor: colors.whiteColor,
        paddingLeft: 20,
        paddingRight: 20,
        paddingTop: 30,
        paddingBottom: 30,
        borderRadius: 10,
    },
    surveyItemContainer: {
        marginTop: 10,
        marginBottom: 20,
    }, 
    questionContainer: {
        marginBottom: 20,
    },
    surveyItemTitle: {
        marginTop: 10,
        marginBottom: 20,
    },
    surveyItemQuestion: {},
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