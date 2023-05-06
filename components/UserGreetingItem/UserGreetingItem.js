import { Platform, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import Icon from '@expo/vector-icons/FontAwesome';
import { colors } from "../../config/colors";

export default UserGreetingItem = ({ user, style, handleNotificationIconClick }) => {
    
    const val = ["morning", "afternoon", "evening", "night"]
    const getGreeting = () => {
        const hr = new Date().getHours();
        if(hr < 12) return 0;
        else if(hr >= 12 && hr < 17) return 1;
        else if(hr >= 17 && hr < 21) return 2;
        else return 3;
    }
    const greeting = val[getGreeting()];

    return (
        <>
            <View style={Object.assign({}, greetingItemStyle.container, style)}>
                <View>
                    <Text style={greetingItemStyle.welcomeText}>Hi, {user && user.name} 👋🏼</Text>
                    <Text style={{ width: "95%" }}>Good {greeting}, see how your research is doing</Text>
                </View>
                <TouchableOpacity onPress={handleNotificationIconClick} style={greetingItemStyle.notificationStyle}>
                    <Icon name="bell-o" style={{ fontSize: 15 }} />
                </TouchableOpacity>
            </View>
        </>
    )
}

const greetingItemStyle = StyleSheet.create({
    container: {
        marginTop: Platform.OS === "android" ? StatusBar.currentHeight + 25 : 25,
        width: "90%",
        flexDirection: "row",
        justifyContent: "space-between",
        alignSelf: "center",
    },
    welcomeText: {
        fontWeight: Platform.OS === "android" ? "bold" : "600",
        fontSize: 20,
        lineHeight: 24,
        fontFamily: "Inter",
    },
    notificationStyle: {
        width: 38,
        height: 38,
        borderRadius: 50,
        backgroundColor: colors.whiteColor,
        alignItems: "center",
        justifyContent: "center",
    }
})