import { Image, StyleSheet, Text } from "react-native"
import { TouchableOpacity, View } from "react-native"

export default ProfileImageItem = ({ style, userImage, userName, handleProfileImageClick }) => {
    return (
        <View style={Object.assign({}, profileItemStyle.container, style)}>
            <TouchableOpacity style={profileItemStyle.profileImageContainer} onPress={handleProfileImageClick}>
                <Image source={userImage ? { uri: userImage } :  require("../../assets/profile.png")} style={profileItemStyle.profileImageStyle} />
            </TouchableOpacity>
            <Text style={profileItemStyle.username}>{userName ? userName : ""}</Text>
        </View>
    )
}

const profileItemStyle = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "center",
    },
    profileImageContainer: {
        width: 41,
        height: 41,
        borderRadius: 50,
        marginRight: 20,
    },
    profileImageStyle: {
        resizeMode: "contain",
        width: 41,
        height: 41,
        borderRadius: 50,
    },
    username: {
        fontFamily: "Poppins",
        fontSize: 15,
    }
})