import {useMediaPermissions} from '@common/hooks';
import Navigation from '@navigation/Navigation';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import 'core-js/stable/atob';
import {useEffect} from 'react';
import 'react-native-gesture-handler';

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
