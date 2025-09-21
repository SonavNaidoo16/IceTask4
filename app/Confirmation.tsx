import { View, Text, Button, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function ConfirmationScreen() {
  const { make, model, days, total } = useLocalSearchParams<{
    make: string;
    model: string;
    days: string;
    total: string;
  }>();

  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Booking Confirmation</Text>
      <Text style={styles.detail}>Car: {make} {model}</Text>
      <Text style={styles.detail}>Days: {days}</Text>
      <Text style={styles.detail}>Total: ${total}</Text>

      <View style={styles.buttonRow}>
        <Button title="Confirm " onPress={() => alert("Booking confirmed! Pay on pickup.")} />
        <Button title="Cancel " onPress={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20 },
  detail: { fontSize: 18, marginBottom: 10 },
  buttonRow: { flexDirection: "row", marginTop: 20, gap: 15 },
});
