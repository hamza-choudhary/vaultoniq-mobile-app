import {MESSAGES} from '@constants';
import Toast from 'react-native-toast-message';

export function genericErrorHandler() {
  Toast.show({type: 'error', text2: MESSAGES.ERRORS.API});
}
