import {ACCESS_TOKEN} from '@constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {jwtDecode} from 'jwt-decode';

export async function isAccessTokenValid() {
  const accessToken = await AsyncStorage.getItem(ACCESS_TOKEN);
  if (!accessToken) {
    throw new Error('token_not_found');
  }
  const decoded = jwtDecode(accessToken);
  if (Date.now() >= decoded.exp * 1000) {
    throw new Error('token_expired');
  }
  return true;
}
