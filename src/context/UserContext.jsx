import { useState } from "react";
import { UserContext } from "./userContextObject";

// Create context

// Provider
export const UserProvider = ({ children }) => {


    const [user, setUser] = useState(null);

    const setUserData = (userData) => {
        setUser(userData);
    };

    const clearUser = () => {
        setUser(null);
    };





    const value = { user, setUserData, clearUser }
    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );


};
