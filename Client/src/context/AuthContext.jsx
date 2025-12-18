import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
    axios.defaults.withCredentials = true;

    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    const [loading, setLoading] = useState(true);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userData, setUserData] = useState(null);

    const getUserData = async () => {
        try {
            setLoading(true);

            const { data } = await axios.get(
                backendUrl + "/api/user/data"
            );

            if (data.success) {
                setUserData(data.userData);
                setIsLoggedIn(true);
            } else {
                setUserData(null);
                setIsLoggedIn(false);
            }

        } catch (error) {
            setUserData(null);
            setIsLoggedIn(false);
        } finally {
            setLoading(false);
        }
    };

    const authenticateStatus = async () => {
        try {
            const { data } = await axios.get(backendUrl + "/api/is-auth");
            if (data.success) {
                setIsLoggedIn(true);
                getUserData();
            }
        } catch (error) {
            toast.error(error.message);
        }
    }

    useEffect(() => {
        getUserData();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                backendUrl,
                isLoggedIn,
                setIsLoggedIn,   
                userData,
                setUserData, 
                loading,
                getUserData,
            }}
        >

            {children}
        </AuthContext.Provider>
    );
};





// import axios from "axios";
// import { createContext, useEffect, useState } from "react";
// import { toast } from "react-toastify";

// export const AuthContext = createContext();

// export const AuthContextProvider = (props) => {

//     axios.defaults.withCredentials = true;

//     const backendUrl = import.meta.env.VITE_BACKEND_URL;
//     const [loading, setLoading] = useState(false)
//     const [isLoggedIn, setIsLoggedIn] = useState(false);
//     const [userData, setUserData] = useState(null);

//     const authenticateStatus = async () => {
//         try {
//             const { data } = await axios.get(backendUrl + "/api/is-auth");
//             if (data.success) {
//                 setIsLoggedIn(true);
//                 getUserData();
//             }
//         } catch (error) {
//             toast.error(error.message);
//         }
//     }

//     const getUserData = async () => {
//         try {
//             const { data } = await axios.get(backendUrl + "/api/user/data");

//             if (data.success) {
//                 setUserData(data.userData);
//                 setIsLoggedIn(true);
//             }

//         } catch {
//             setIsLoggedIn(false);
//             setUserData(null);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const value = {
//         backendUrl,
//         isLoggedIn, setIsLoggedIn,
//         userData, setUserData,
//         getUserData
//     }

//     useEffect(() => {
//         getUserData();
//     }, []);

//     return (
//         <AuthContext.Provider value={value}>
//             {props.children}
//         </AuthContext.Provider>
//     )
// }