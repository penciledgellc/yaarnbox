import { Button, Platform, StyleSheet, Text, TouchableOpacity } from "react-native"
import { colors } from "../../config/colors"

export const CustomButton = ({ title, containerStyle, buttonTextStyle, buttonTextColor, handleButtonClick, icon }) => {
    
    const styles = StyleSheet.create({
        container: {
            backgroundColor: colors.blueColor1,
            borderRadius: 10,
            alignItems: "center",
            alignSelf: "center",
            justifyContent: "center",
            width: "90%",
        },
        androidTextStyle: {
            fontSize: 18,
            lineHeight: 27,
            fontWeight: "bold",
            fontFamily: "Poppins",
            color: buttonTextColor ? buttonTextColor : colors.paleGreyColor,
        },
        iosTextStyle: {
            fontSize: 18,
            lineHeight: 27,
            fontWeight: "500",
            fontFamily: "Poppins",
        },
    })
    
    return (
        <>
            <TouchableOpacity style={containerStyle ? Object.assign({}, styles.container, containerStyle) : styles.container} onPress={handleButtonClick}>
                {
                    Platform.OS === "android" ? 
                    <Text style={buttonTextStyle ? Object.assign({}, styles.androidTextStyle, buttonTextStyle) : styles.androidTextStyle} onPress={handleButtonClick}>{title}</Text> :
                    
                    <Button color={buttonTextColor ? buttonTextColor : colors.paleGreyColor} style={buttonTextStyle ? Object.assign({}, styles.iosTextStyle, buttonTextStyle) : styles.iosTextStyle} title={title} onPress={handleButtonClick} />
                }
                { icon && icon }
            </TouchableOpacity>
        </>
    )
}