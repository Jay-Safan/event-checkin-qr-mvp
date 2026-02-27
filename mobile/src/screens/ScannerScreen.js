import { useEffect, useMemo, useState } from "react";
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { postCheckin } from "../api/client";
import StateView from "../components/StateView";
import { parseQrPayload } from "../utils/parseQrPayload";

function toResultState(error) {
  if (error.message === "invalid_qr") {
    return {
      type: "invalid",
      title: "Invalid QR",
      message: "QR payload is not valid for this app."
    };
  }

  if (error.status === 409) {
    return {
      type: "already_checked",
      title: "Already Checked In",
      message: "This attendee is already checked in."
    };
  }

  if (error.status === 404) {
    return {
      type: "token_not_found",
      title: "Token Not Found",
      message: "Token was not found in the system."
    };
  }

  return {
    type: "error",
    title: "Check-in Failed",
    message: error.message || "Unexpected error occurred."
  };
}

export default function ScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();

  const [loading, setLoading] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!permission) return;
    if (!permission.granted) requestPermission();
  }, [permission, requestPermission]);

  async function handleBarcodeScanned({ data }) {
    if (loading || scanned) return;

    setScanned(true);
    setLoading(true);
    setResult(null);

    try {
      const token = parseQrPayload(data);
      const response = await postCheckin(token);
      setResult({
        type: "success",
        title: "Checked In",
        message: `${response.attendee?.name || "Attendee"} checked in successfully.`
      });
    } catch (error) {
      setResult(toResultState(error));
    } finally {
      setLoading(false);
    }
  }

  function resetScan() {
    setScanned(false);
    setResult(null);
    setLoading(false);
  }

  const statusLabel = useMemo(() => {
    if (loading) return "Checking in...";
    if (scanned) return "Scan complete";
    return "Point camera at attendee QR";
  }, [loading, scanned]);

  if (!permission) {
    return (
      <SafeAreaView style={styles.container}>
        <StateView title="Camera Permission" message="Requesting camera access..." />
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.container}>
        <StateView
          kind="error"
          title="Camera Permission Needed"
          message="Tap the button below to grant camera permission."
        />
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Event Check-In Scanner</Text>
      <Text style={styles.subtitle}>{statusLabel}</Text>

      <View style={styles.scannerWrap}>
        <CameraView
          style={StyleSheet.absoluteFillObject}
          onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
          barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
        />
      </View>

      {result ? (
        <StateView
          kind={result.type === "success" ? "info" : "error"}
          title={result.title}
          message={result.message}
        />
      ) : null}

      <TouchableOpacity style={styles.button} onPress={resetScan}>
        <Text style={styles.buttonText}>{scanned ? "Scan Again" : "Reset"}</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    padding: 16,
    gap: 12
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0f172a"
  },
  subtitle: {
    color: "#475569"
  },
  scannerWrap: {
    height: 320,
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    backgroundColor: "#000"
  },
  button: {
    backgroundColor: "#1d4ed8",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center"
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "600"
  }
});