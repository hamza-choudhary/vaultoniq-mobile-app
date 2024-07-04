import {ACCESS_TOKEN, REFRESH_TOKEN} from '@constants';
import {AuthContext} from '@contexts';
import {getUserFromToken} from '@helpers';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PropTypes from 'prop-types';
import {useCallback, useEffect, useState} from 'react';

export function AuthProvider({children}) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userId, setUserId] = useState(null);

  const login = useCallback(async ({accessToken, refreshToken}) => {
    try {
      if (!accessToken || !refreshToken) {
        throw new Error('token_not_found');
      }
      await AsyncStorage.setItem(REFRESH_TOKEN, refreshToken);
      await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
      const accessUserId = await getUserFromToken(accessToken);

      setUserId(accessUserId);
      setIsLoggedIn(true);
    } catch (error) {
      logout();
    }
  }, []);

  const logout = async () => {
    setIsLoggedIn(false);

    await AsyncStorage.removeItem(ACCESS_TOKEN);
    await AsyncStorage.removeItem(REFRESH_TOKEN);
  };

  useEffect(() => {
    const initializeAuth = async () => {
      //? getItem does not throw error
      const accessToken = await AsyncStorage.getItem(ACCESS_TOKEN);
      const refreshToken = await AsyncStorage.getItem(REFRESH_TOKEN);
      login({accessToken, refreshToken});
    };

    initializeAuth();
  }, [login]);

  return (
    <AuthContext.Provider value={{logout, login, isLoggedIn, userId}}>
      {children}
    </AuthContext.Provider>
  );
}

AuthProvider.propTypes = {
  children: PropTypes.node,
};
