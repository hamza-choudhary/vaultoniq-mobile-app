import {useMediaPermissions} from '@common/hooks';
import Navigation from '@navigation/Navigation';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {toastConfig} from '@utils';
import {decode} from 'base-64';
import {useEffect} from 'react';
import 'react-native-gesture-handler';
import Toast from 'react-native-toast-message';

global.atob = decode;

const queryClient = new QueryClient();

export default function App() {
  const {hasCameraPermission, hasGalleryPermission, requestPermissions} =
    useMediaPermissions();

  useEffect(() => {
    if (!hasCameraPermission || !hasGalleryPermission) {
      requestPermissions();
    }
  }, [hasCameraPermission, hasGalleryPermission, requestPermissions]);

  return (
    <QueryClientProvider client={queryClient}>
      <Navigation />
      <Toast position="top" config={toastConfig} />
    </QueryClientProvider>
  );
}
