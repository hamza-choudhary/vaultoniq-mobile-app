import {ACCESS_TOKEN} from '@constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {jwtDecode} from 'jwt-decode';

export async function isAccessTokenValid() {
  try {
    const accessToken = await AsyncStorage.getItem(ACCESS_TOKEN);
    if (!accessToken) {
      throw Error('token_not_found');
    }
    const decoded = jwtDecode(accessToken);
    if (Date.now() >= decoded.exp * 1000) {
      throw Error('token_expired');
    }
    return true;
  } catch (error) {
    return false;
  }
}
