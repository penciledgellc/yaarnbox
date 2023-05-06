import { Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import Icon from '@expo/vector-icons/Entypo';
import { colors } from "../../config/colors";

export default ItemTitle = ({ title, style, textColor, fontSize, handleIconPress, removeIcon }) => {

    const itemTitleStyle = StyleSheet.create({
        container: {
            width: "90%",
            flexDirection: "row",
            alignSelf: "center",
            justifyContent: "space-between",
            alignItems: "center"
        },
        textStyle: {
            fontFamily: "Poppins",
            fontSize: fontSize ? fontSize : 19.24,
            fontWeight: Platform.OS === "android" ? "normal" : "400",
            lineHeight: 28.86,
            color: textColor ? textColor : "unset"
        },
        iconContainer: {
            backgroundColor: colors.whiteColor,
            padding: 6,
            borderRadius: 5,
        }
    })
    
    return (
        <>
            <View style={Object.assign({}, itemTitleStyle.container, style)}>
                <Text style={itemTitleStyle.textStyle}>{title}</Text>
                {
                    !removeIcon && <TouchableOpacity style={itemTitleStyle.iconContainer} onPress={handleIconPress}>
                        <Icon name="dots-three-horizontal" />
                    </TouchableOpacity>
                }
            </View>
        </>
    )
}