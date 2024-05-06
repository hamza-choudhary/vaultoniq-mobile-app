import {useEffect, useState} from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
  useCodeScanner,
} from 'react-native-vision-camera';

export default function QRScreen() {
  const [qrData, setQRData] = useState('');
  const [scanningActive, setScanningActive] = useState(true);
  const {hasPermission, requestPermission} = useCameraPermission();
  const device = useCameraDevice('back');

  const codeScanner = useCodeScanner({
    codeTypes: ['qr', 'ean-13'],
    onCodeScanned: codes => {
      if (scanningActive) {
        setScanningActive(false);
        console.log(`Scanned ${codes[0].value}`);
        setQRData(codes[0].value);
      }
    },
  });

  useEffect(() => {
    if (!hasPermission) {
      requestPermission();
    }
  }, [hasPermission, requestPermission]);

  if (!hasPermission) {
    return <Text>User dont have permission</Text>;
  }
  if (device == null) {
    return <Text>No camera found on your mobile</Text>;
  }

  if (qrData && scanningActive === false) {
    return (
      <>
        <Text>{qrData}</Text>
        <TouchableOpacity onPress={() => setScanningActive(true)}>
          <Text>again</Text>
        </TouchableOpacity>
      </>
    );
  }

  return (
    <View style={styles.flex1}>
      <Camera
        device={device}
        codeScanner={codeScanner}
        isActive={true}
        style={styles.flex1}
        onError={err => {
          console.log(err);
        }}
      />
      <View style={styles.overlayContainer}>
        <View style={styles.overlayTopBottom} />
        <View style={styles.scannerBoxContainer}>
          <View style={styles.overlayLeftRight} />
          <View style={styles.scannerBox}>
            {/* <Image
              style={styles.corners}
              source={require('./src/scanner.png')}
            /> */}
          </View>
          <View style={styles.overlayLeftRight} />
        </View>
        <View style={styles.overlayTopBottom} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex1: {
    flex: 1,
  },
  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
    position: 'absolute',
  },
  scannerBoxContainer: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  },
  scannerBox: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  corners: {
    width: '100%',
    height: '100%',
  },
  overlayTopBottom: {
    width: '100%',
    height: '33%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  overlayLeftRight: {
    width: '15%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
});
