import Toast from "react-native-toast-message";
export const validateEmail = (email) => {
    if (!email) return false;

    const re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email);

}

export const showToast = ({ type, text }) => {
    return Toast.show({
        type: type,
        text1: text,
    })
}

export const yaarnboxMaxToken = "yaarnbox-max-token";
export const userMailKey = "yaarnbox-max-user-mail";
export const userFullName = "yaarnbox-max-user-name";
