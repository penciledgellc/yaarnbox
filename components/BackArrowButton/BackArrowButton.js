import { Platform, StyleSheet, TouchableOpacity } from "react-native"
import IosIcon from '@expo/vector-icons/MaterialIcons';
import Icon from '@expo/vector-icons/Ionicons';
import { colors } from "../../config/colors";


export default BackArrowButton = ({ handleBackButtonClick, style }) => {
    return (
        <TouchableOpacity onPress={handleBackButtonClick} style={Object.assign({}, backButtonStyles.container, style)}>
            {
                Platform.OS === "ios" ? <IosIcon name="arrow-back-ios" color={colors.blueColor1} style={{ fontSize: 18 }} /> :
                <Icon name="arrow-back" color={colors.blueColor1} style={{ fontSize: 18 }} /> 
            }
        </TouchableOpacity>
    )
}

const backButtonStyles = StyleSheet.create({
    container: {
        marginBottom: 25,
    }
})