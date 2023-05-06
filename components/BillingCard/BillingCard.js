import { StyleSheet, Text, View } from "react-native"
import Icon1 from "@expo/vector-icons/Octicons"
import { colors } from "../../config/colors"
import HorizontalBorder from "../HorizontalBorder/HorizontalBorder"

export default BillingCard = ({ plan, style, planActive }) => {
    return (
        <>
            <View style={Object.assign({}, billingCardStyles.container, style)}>
                {
                    !planActive ? <Text style={billingCardStyles.billingPlanText}>You have no active plan.</Text> :
                    <>
                        <Text style={billingCardStyles.billingPlanText}>Current Plan- {plan}</Text>
                        <HorizontalBorder style={{ backgroundColor: colors.blueColor1 }} />
                        <View style={billingCardStyles.itemContainer}>
                            <Icon1 name="check-circle-fill" color={colors.blueColor1} />
                            <Text style={billingCardStyles.billingItemText}>Create up to {plan === "Basic" ? 5 : plan === "Premium" ? 10 : plan === "Enterprise" ? 15 : 0} Chat room Projects</Text>
                        </View>
                        <View style={billingCardStyles.itemContainer}>
                            <Icon1 name="check-circle-fill" color={colors.blueColor1} />
                            <Text style={billingCardStyles.billingItemText}>Word Cloud Integration</Text>
                        </View>
                        <View style={billingCardStyles.itemContainer}>
                            <Icon1 name="check-circle-fill" color={colors.blueColor1} />
                            <Text style={billingCardStyles.billingItemText}>Audio to Text</Text>
                        </View>
                        <View style={billingCardStyles.itemContainer}>
                            <Icon1 name="check-circle-fill" color={colors.blueColor1} />
                            <Text style={billingCardStyles.billingItemText}>{plan === "Basic" ? "1(one)" : plan === "Premium" ? "3(three)" : plan === "Enterprise" ? "6(six)" : 0} Admin</Text>
                        </View>
                        <View style={billingCardStyles.itemContainer}>
                            <Icon1 name="check-circle-fill" color={colors.blueColor1} />
                            <Text style={billingCardStyles.billingItemText}>Create up to {plan === "Basic" ? 5 : plan === "Premium" ? 10 : plan === "Enterprise" ? 50 : 0} Surveys with {plan === "Basic" ? 100 : plan === "Premium" ? 500 : plan === "Enterprise" ? 1000 : 0} participants</Text>
                        </View>
                        <View style={billingCardStyles.itemContainer}>
                            <Icon1 name="check-circle-fill" color={colors.blueColor1} />
                            <Text style={billingCardStyles.billingItemText}>Create up to {plan === "Basic" ? 5 : plan === "Premium" ? 10 : plan === "Enterprise" ? 50 : 0} Polls with {plan === "Basic" ? 100 : plan === "Premium" ? 500 : plan === "Enterprise" ? 1000 : 0} participants</Text>
                        </View>
                        <View style={billingCardStyles.itemContainer}>
                            <Icon1 name="check-circle-fill" color={colors.blueColor1} />
                            <Text style={billingCardStyles.billingItemText}>
                                Data Analytics like {plan === "Basic" ? "Frequency Table" : plan === "Premium" ? "Frequency Table" : plan === "Enterprise" ? "Tabulation and Advanced Analytics" : ""}
                            </Text>
                        </View>
                        <View style={billingCardStyles.itemContainer}>
                            <Icon1 name="check-circle-fill" color={colors.blueColor1} />
                            <Text style={billingCardStyles.billingItemText}>
                                Export Data in {plan === "Basic" ? "XLSX" : plan === "Premium" ? "XLSX, CSV, SAV" : plan === "Enterprise" ? "XLSX" : ""} format only
                            </Text>
                        </View>
                        <View style={billingCardStyles.itemContainer}>
                            <Icon1 name="check-circle-fill" color={colors.blueColor1} />
                            <Text style={billingCardStyles.billingItemText}>
                                Export Report in {plan === "Basic" ? "PDF format" : plan === "Premium" ? "PDF and Powerpoint format" : plan === "Enterprise" ? "PDF and Powerpoint,with link to report" : ""}
                            </Text>
                        </View>
                        <View style={billingCardStyles.itemContainer}>
                            <Icon1 name="check-circle-fill" color={colors.blueColor1} />
                            <Text style={billingCardStyles.billingItemText}>Have Charts</Text>
                        </View>
                    </>
                }
            </View>        
        </>
    )
}


const billingCardStyles = StyleSheet.create({
    container: {
        backgroundColor: colors.whiteColor,
        borderRadius: 10,
        padding: 30,
    },
    itemContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 15,
        marginBottom: 5,
    },
    billingPlanText: {
        fontFamily: "Poppins",
        color: colors.blueColor1,
        marginBottom: 10,
    },
    billingItemText: {
        marginLeft: 10,
        fontFamily: "Poppins"
    }
})