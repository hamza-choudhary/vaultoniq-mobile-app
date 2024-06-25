import {ACCESS_TOKEN, REFRESH_TOKEN} from '@constants';
import {AuthContext} from '@contexts';
import {isAccessTokenValid} from '@helpers';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';

export function AuthProvider({children}) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  function login() {
    setIsLoggedIn(true);
  }

  async function logout() {
    setIsLoggedIn(false);
    try {
      await AsyncStorage.removeItem(ACCESS_TOKEN);
      await AsyncStorage.removeItem(REFRESH_TOKEN);
    } catch (error) {}
  }

  useEffect(() => {
    (async () => {
      try {
        await isAccessTokenValid();
        login();
      } catch (error) {
        console.log(error);
        logout();
      }
    })();
  }, []);

  return (
    <AuthContext.Provider value={{logout, login, isLoggedIn}}>
      {children}
    </AuthContext.Provider>
  );
}

AuthProvider.propTypes = {
  children: PropTypes.node,
};
