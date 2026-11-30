import { CameraView, useCameraPermissions } from 'expo-camera'
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useBarcoder } from './hooks/useBarcoder'

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();

  const {
    barcode,
    isReading,
    error,
    onBarcodeScanned,
    scanAgain,
  } = useBarcoder()

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        barcodeScannerSettings={{
          barcodeTypes: ["ean13", "ean8"],
        }}
        onBarcodeScanned={isReading ? undefined : onBarcodeScanned}
      />
      <View style={styles.buttonContainer}>
        <Text style={styles.text}>
          {error ?? `Barcode: ${barcode?.text ?? ""}`}
        </Text>

        <TouchableOpacity style={styles.button} onPress={scanAgain}>
          <Text style={styles.buttonText}>Scan again</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 80,
    left: 0,
    right: 0,
    alignItems: 'center',
    gap: 16,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#b57149',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  text: {
    fontSize: 16,
    color: 'white',
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    overflow: 'hidden',
  },
});
