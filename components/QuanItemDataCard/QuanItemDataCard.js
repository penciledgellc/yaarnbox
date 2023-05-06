import { Dimensions, Platform, StyleSheet, Text, View } from "react-native"
import { colors } from "../../config/colors"
import { CustomButton } from "../Button/Button"

export default QuanItemDataCard = ({ data, type, handleViewButtonClick,  participantView }) => {
    return (
        <>
            <View style={quanItemDataCardStyles.quanItemDataCard}>
                <Text style={quanItemDataCardStyles.title}>{data.title}</Text>
                {
                    participantView && <>
                    {
                        data.answered ? <CustomButton title={`Already taken ${type ? type.toLocaleLowerCase() : ''}`} buttonTextColor={colors.greyColor} containerStyle={Object.assign({}, quanItemDataCardStyles.viewBtn, quanItemDataCardStyles.disabledBtn)} /> :
                        <CustomButton title={`Take ${type ? type : ''}`} containerStyle={quanItemDataCardStyles.viewBtn} handleButtonClick={handleViewButtonClick} />
                    }
                    </>
                }
                {
                    !participantView && <CustomButton title={`View ${type ? type : ''}`} containerStyle={quanItemDataCardStyles.viewBtn} handleButtonClick={handleViewButtonClick} />
                }
            </View>
        </>
    )
}

const quanItemDataCardStyles = StyleSheet.create({
    quanItemDataCard: {
        width: Dimensions.get("window").width * 0.7,
        backgroundColor: colors.whiteColor,
        padding: 30,
        borderRadius: 15,
        alignItems: "center",
        marginTop: 20,
        marginRight: 20,
    },
    title: {
        fontFamily: "Poppins",
        fontSize: 20,
        marginBottom: 10,
    },
    viewBtn: {
        width: "auto",
        marginTop: 10,
        padding: Platform.OS === "android" ? 9 : 3,
    },
    disabledBtn: {
        backgroundColor: colors.lightGreyColor1,
    }
})
