import {useMediaPermissions} from '@common/hooks';
import Navigation from '@navigation/Navigation';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {decode} from 'base-64';
import {useEffect} from 'react';
import 'react-native-gesture-handler';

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
    </QueryClientProvider>
  );
}
