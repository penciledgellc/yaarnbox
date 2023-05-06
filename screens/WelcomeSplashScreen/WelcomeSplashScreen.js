import React, { useState } from "react"
import { StyleSheet, SafeAreaView, View } from "react-native"
import { colors } from "../../config/colors"
import { CustomButton } from "../../components/Button/Button"
import { imageSlides } from "../../components/ImageSlideComponent/data"
import ImageSlides from "../../components/ImageSlideComponent/ImageSlides"
import SplashScreenIndicator from "../../components/SplashScreenIndicator/SplashScreenIndicator"

export default WelcomeSplashScreen = ({ navigation }) => {
    const [ currentSlideIndex, setCurrentSlideIndex ] = useState(0);

    const handlePress = () => navigation.navigate('Login')

    return (
        <>
            <SafeAreaView style={splashScreenStyles.splashImagesContainer}>
                <ImageSlides style={splashScreenStyles.splashImagesContainer} setCurrentSlide={setCurrentSlideIndex} />
            </SafeAreaView>
            
            <CustomButton title={"Get Started"} containerStyle={splashScreenStyles.getStartedContainer} handleButtonClick={handlePress} />

            <View style={splashScreenStyles.sliderContainer}>
                {
                    React.Children.toArray(imageSlides.map((_, index) => (
                        <SplashScreenIndicator currentIndex={currentSlideIndex} loopIndex={index} style={splashScreenStyles.indicator} />
                    )))
                }
                
            </View>
        </>
    )
}

const splashScreenStyles = StyleSheet.create({
    mainContainer: {
        flex: 1,
    },
    splashImagesContainer: {
        flex: 0.75,
        paddingBottom: "4%",
    },
    getStartedContainer: {
        flex: 0.1,
    },
    sliderContainer: {
        flex: 0.15,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center"
    },
    indicator: {
        height: 5,
        width: 5,
        backgroundColor: colors.lightGreyColor,
        marginHorizontal: 3,
        borderRadius: 50,
    },
})