import { Dimensions, FlatList, Image, StyleSheet, Text, View } from "react-native";
import Lottie from 'lottie-react-native';
import { imageSlides } from "./data";
import { useCallback, useRef } from "react";

const { width, height } = Dimensions.get("window");

const ImageSlide = ({ imageItem }) => {
    return (
        <>
            {
                imageItem.animation ? <View style={{ alignItems: "center", flexWrap: "wrap", maxWidth: "100%", flex: (1/3) }}>
                    <Lottie source={imageItem.image} autoPlay loop style={imageSlideStyle.image} />
                    <Text style={imageSlideStyle.text}>{imageItem.text}</Text>
                </View> :

                <View style={{ alignItems: "center", flexWrap: "wrap", maxWidth: "100%", flex: (1/3) }}>
                    <Image source={imageItem.image} style={imageSlideStyle.image} />
                    <Text style={imageSlideStyle.text}>{imageItem.text}</Text>
                </View>
            }
        </>
    )
}

export default ImageSlidesContainer = ({ setCurrentSlide }) => {
    const imageSliderRef = useRef({
        viewAreaCoveragePercentThreshold: 50
    });

    const handleImageScroll = useCallback((items) => {
        setCurrentSlide(items.changed[0].index)
    }, [])

    return (
        <>
            <FlatList 
                data={imageSlides} 
                contentContainerStyle={imageSlideStyle.container}
                showsHorizontalScrollIndicator={false}
                renderItem={({ item }) => <ImageSlide imageItem={item} />}
                pagingEnabled
                style={{ width: "100%" }}
                keyExtractor={item => item.id}
                horizontal
                onViewableItemsChanged={handleImageScroll}
                viewabilityConfig={imageSliderRef.current}
            />
            <View></View>
        </>
    )
}

const imageSlideStyle = StyleSheet.create({
    container: {
        marginTop: height * 0.03,
        height: height * 0.66,
        alignSelf: "flex-start",
        position: "relative",
    },
    image: {
        position: "relative",
        resizeMode: "contain",
        width: width * 0.96,
        maxWidth: "100%",
        height: height * 0.565,
        alignSelf: "center",
        justifyContent: "center",
    },
    text: {
        fontFamily: "Poppins",
        fontWeight: Platform.OS === "android" ? "lighter" : "500",
        fontSize: height < 700 ? 16 : 20,
        lineHeight: 30,
        textAlign: "center",
        width: "90%",
        alignSelf: "center",
        position: "absolute",
        bottom: 0, 
    }
})