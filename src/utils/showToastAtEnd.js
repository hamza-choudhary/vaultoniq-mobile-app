import Toast from 'react-native-toast-message';

export function showToastAtEnd(toastObject) {
  setTimeout(() => {
    Toast.show(toastObject);
  }, 0);
}
