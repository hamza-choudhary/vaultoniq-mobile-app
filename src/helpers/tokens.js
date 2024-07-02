import {jwtDecode} from 'jwt-decode';

export async function getUserFromToken(accessToken) {
  if (!accessToken) {
    throw new Error('token_not_found');
  }
  const decoded = jwtDecode(accessToken);
  if (Date.now() >= decoded.exp * 1000) {
    throw new Error('token_expired');
  }
  return decoded.user_id;
}
