import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function StateView({ title, message, buttonLabel, onPress, kind = "info" }) {
  return (
    <View style={[styles.box, kind === "error" ? styles.error : null]}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {onPress ? (
        <TouchableOpacity style={styles.button} onPress={onPress}>
          <Text style={styles.buttonText}>{buttonLabel || "Try again"}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 1,
    borderColor: "#dbeafe",
    backgroundColor: "#eff6ff",
    borderRadius: 12,
    padding: 14,
    gap: 8
  },
  error: {
    borderColor: "#fecaca",
    backgroundColor: "#fef2f2"
  },
  title: {
    fontWeight: "700",
    fontSize: 16,
    color: "#0f172a"
  },
  message: {
    color: "#1e293b"
  },
  button: {
    backgroundColor: "#1d4ed8",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignSelf: "flex-start"
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "600"
  }
});
