import { Dimensions, StyleSheet, View } from "react-native"
import { colors } from "../../config/colors"
import Icon from "@expo/vector-icons/Ionicons"
import Icon2 from "@expo/vector-icons/Feather"
import { useRoute } from "@react-navigation/native"
import { useEffect, useState } from "react"

export default ClientBottomNavigationBar = ({ handleRoutesClick }) => {
    const route = useRoute();
    const [ currentRoute, setCurrentRoute ] = useState(0);

    useEffect(() => {
    
        if (route.name === "Client Dashboard") return setCurrentRoute(0);
        if (route.name === "Client Projects" || route.name === "Client Quantitative Project Screen" || route.name === "Client Qualitative Project Screen") return setCurrentRoute(1);
        if (route.name === "Client Analytics") return setCurrentRoute(2);
        if (route.name === "Client Profile") return setCurrentRoute(3);
    
    }, [route])

    return (
        <View style={bottomNavStyles.wrapper}>
            <View style={bottomNavStyles.container}>
                <Icon name="home-outline" style={{ fontSize: 20 }} color={currentRoute === 0 ? colors.blueColor1 : colors.blackColor} onPress={!handleRoutesClick ? () => {} : () => handleRoutesClick[0]()} />
                <Icon name="md-folder-outline" style={{ fontSize: 20 }} color={currentRoute === 1 ? colors.blueColor1 : colors.blackColor} onPress={!handleRoutesClick ? () => {} : () => handleRoutesClick[1]()} />
                <Icon name="stats-chart-outline" style={{ fontSize: 20 }} color={currentRoute === 2 ? colors.blueColor1 : colors.blackColor} onPress={!handleRoutesClick ? () => {} : () => handleRoutesClick[2]()}  />
                <Icon2 name="user" style={{ fontSize: 20 }} color={currentRoute === 3 ? colors.blueColor1 : colors.blackColor} onPress={!handleRoutesClick ? () => {} : () => handleRoutesClick[3]()}  />
            </View>
        </View>
    )
}

const bottomNavStyles = StyleSheet.create({
    wrapper: {
        backgroundColor: colors.whiteColor,
        height: Dimensions.get("window").height * 0.08,
    },
    container: {
        alignItems: "center",
        justifyContent: "space-between",
        flexDirection: "row",
        width: "90%",
        alignSelf: "center",
        height: "100%",
    }
})