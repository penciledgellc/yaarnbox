import { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { userFullName, userMailKey, yaarnboxMaxToken } from "../utils/utils";

export const UserContext = createContext({});

export const useUserContext = () => useContext(UserContext);

export const getUserToken = async () => {
    try {
        const token = await AsyncStorage.getItem(yaarnboxMaxToken);
        return token
    } catch (error) {
        return null
    }
}

export const getSavedUserMail = async () => {
    try {
        const mail = await AsyncStorage.getItem(userMailKey);
        return mail
    } catch (error) {
        return null
    }
}

export const getSavedUserName = async () => {
    try {
        const name = await AsyncStorage.getItem(userFullName);
        return name
    } catch (error) {
        return null
    }
}

export const UserContextProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {

        getUserToken().then(res => {
            console.log(res)
        }).catch(err => {

        })
        
    }, [])

    return (
        <UserContext.Provider value={{ user, setUser }}>
            { children }
        </UserContext.Provider>
    )
}

const handleLogoutBtnClick = async () => {
    try {
        await AsyncStorage.removeItem(yaarnboxMaxToken);
        navigation.navigate("Login");
    } catch (error) {
        console.warn(error)
    }
}
