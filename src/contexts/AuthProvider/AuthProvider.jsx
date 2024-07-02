import {ACCESS_TOKEN, REFRESH_TOKEN} from '@constants';
import {AuthContext} from '@contexts';
import {getUserFromToken} from '@helpers';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';

export function AuthProvider({children}) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userId, setUserId] = useState(null);

  const login = async ({accessToken, refreshToken}) => {
    if (!accessToken || !refreshToken) {
      throw new Error('token_not_found');
    }
    await AsyncStorage.setItem(REFRESH_TOKEN, refreshToken);
    await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
    const accessUserId = await getUserFromToken(accessToken);

    setUserId(accessUserId);
    setIsLoggedIn(true);
  };

  const logout = async () => {
    setIsLoggedIn(false);

    await AsyncStorage.removeItem(ACCESS_TOKEN);
    await AsyncStorage.removeItem(REFRESH_TOKEN);
  };

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const accessToken = await AsyncStorage.getItem(ACCESS_TOKEN);
        const refreshToken = await AsyncStorage.getItem(REFRESH_TOKEN);

        await login({accessToken, refreshToken});
      } catch (error) {
        await logout();
      }
    };

    initializeAuth();
  }, []);

  return (
    <AuthContext.Provider value={{logout, login, isLoggedIn, userId}}>
      {children}
    </AuthContext.Provider>
  );
}

AuthProvider.propTypes = {
  children: PropTypes.node,
};
