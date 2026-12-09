import {createContext, useContext, useState, useEffect} from 'react';

const UserContext = createContext({});

export const UserProvider = ({children}) => {
    const [userInfo, setUserInfo] = useState(() => {
  const userData = localStorage.getItem('Devburguer:userData');
  return userData ? JSON.parse(userData) : {};
});

    const putUserData = (userInfo) => {
        setUserInfo(userInfo);

        localStorage.setItem('Devburguer:userData', JSON.stringify(userInfo));
    }

    const logout = () => {
        localStorage.removeItem('Devburguer:userData');
        setUserInfo({});
    }

    useEffect(() => {
        const userInfoLocalStorage = localStorage.getItem('Devburguer:userData');

        if(userInfoLocalStorage){
            setUserInfo(JSON.parse(userInfoLocalStorage));
        }
    }, [])

    return (
        <UserContext.Provider value={{userInfo, putUserData, logout}}>
            {children}
        </UserContext.Provider>
    )
};

export const useUser = () => {
    const context = useContext(UserContext)

    if(!context){
        throw new Error('useUser must be a valid context')
    }

    return context
};