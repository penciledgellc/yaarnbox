import { colors } from "../config/colors";

export const chartConfig = {
    backgroundColor: colors.whiteColor,
    backgroundGradientFrom: colors.whiteColor,
    backgroundGradientFromOpacity: 0,
    backgroundGradientTo: colors.whiteColor,
    backgroundGradientToOpacity: 0.5,
    color: (opacity = 1) => `rgba(0, 118, 247, ${opacity})`,
    strokeWidth: 2,
    barPercentage: 0.5,
    useShadowColorFromDataset: false,
    fillShadowGradientFrom: colors.paleBlueColor,
    fillShadowGradientTo: colors.blueColor1,
    fillShadowGradientToOpacity: 0.3,
};