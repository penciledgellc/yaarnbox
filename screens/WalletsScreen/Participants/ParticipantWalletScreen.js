import { useState } from "react";
import { Dimensions, Platform, RefreshControl, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import ParticipantNavigationBar from "../../../components/BottomNavigationBar/ParticipantNavigationBar"
import { CustomButton } from "../../../components/Button/Button";
import ItemTitle from "../../../components/ItemTitleWithInfo/ItemTitle"
import { colors } from "../../../config/colors";
import { showToast } from "../../../utils/utils";
import Icon from "@expo/vector-icons/AntDesign";

export default ParticipantWalletScreen = ({ navigation }) => {
    const [ refreshing, setRefreshing ] = useState(false);

    const handleRefresh = async () => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 1500);
    }

    const handleRedeemPoints = () => {
        showToast({ type: "info", text: "Still in development" })
    }

    return (
        <>
            <ScrollView contentContainerStyle={participantWalletStyles.scrollContainer} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}>
                <ItemTitle title={"My wallet"} />
                <Text style={participantWalletStyles.infoText}>Our reward system is in points redeemable in cash and kind</Text>
                <View style={participantWalletStyles.pointsWrapper}>
                    <View style={participantWalletStyles.pointsContainer}>
                        <Text style={participantWalletStyles.totalPoints}>598</Text>
                        <Text style={participantWalletStyles.pointsText}>Points earned</Text>
                        <CustomButton title={"Redeem Now"} handleButtonClick={handleRedeemPoints} buttonTextStyle={Platform.OS === "android" ? { padding: 5 } : {}} />
                    </View>
                </View>
                <View style={participantWalletStyles.withdrawalWrapper}>
                    <View style={participantWalletStyles.headingContainer}>
                        <Text style={participantWalletStyles.headingText}>Withdrawal history</Text>
                        <TouchableOpacity style={participantWalletStyles.filterContainer}>
                            <Text style={participantWalletStyles.filterText}>All</Text>
                            <Icon name="filter" color={colors.greyColor} />
                        </TouchableOpacity>
                    </View>
                    <View style={participantWalletStyles.withdrawalInfoContainer}>

                    </View>
                </View>
            </ScrollView>
            <ParticipantNavigationBar
                handleRoutesClick={[
                    () => navigation.navigate("Participant Dashboard"),
                    () => navigation.navigate("Participant Projects"),
                    () => navigation.navigate("Participant Wallet"),
                    () => navigation.navigate("Participant Profile"),
                ]}
            />
        </>
    )
}

const participantWalletStyles = StyleSheet.create({
    scrollContainer: {
        paddingBottom: 100,
        marginTop: StatusBar.currentHeight + 50,
    },
    infoText: {
        width: "90%",
        alignSelf: "center",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 10,
    },
    pointsWrapper: {
        width: "90%",
        backgroundColor: colors.whiteColor,
        borderRadius: 10,
        alignSelf: "center",
        alignItems: "center",
        padding: 35,
        marginTop: 30,
        marginBottom: 30,
    },
    pointsContainer: {
        borderWidth: 1,
        borderColor: colors.lightGreyColor,
        borderRadius: 10,
        width: "100%",
        padding: 40,
        alignContent: "center",
        justifyContent: "center"
    },
    totalPoints: {
        fontSize: 28,
        textAlign: "center",
        fontFamily: "Poppins"
    },
    pointsText: {
        textAlign: "center",
        fontFamily: "Poppins",
        fontSize: 14,
        marginBottom: 20,
        color: colors.greyColor,
    },
    withdrawalWrapper: {
        width: "90%",
        backgroundColor: colors.whiteColor,
        borderRadius: 10,
        alignSelf: "center",
        alignItems: "center",
        padding: 35,
    },
    headingContainer: {
        flexDirection: "row",
        alignSelf: "flex-start",
        width: "100%",
        justifyContent: "space-between",
    },
    headingText: {
        fontFamily: "Poppins",
        fontSize: 15,
    },
    filterContainer: {
        flexDirection: "row",
        alignItems: "center",  
    },
    filterText: {
        fontFamily: "Poppins",
        color: colors.greyColor,
        marginRight: 6,
    },
    withdrawalInfoContainer: {
        width: "100%",
        backgroundColor: colors.lightGreyColor2,
        height: Dimensions.get("window").height * 0.25,
        borderRadius: 10,
        marginTop: 20,
    },
})