import { useState } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

type Car = {
  id: string;
  make: string;
  model: string;
  costPerDay: number;
};

const sampleCars: Car[] = [
  { id: "1", make: "Audi", model: "S5", costPerDay: 340 },
  { id: "2", make: "BMW", model: "X5", costPerDay: 120 },
  { id: "3", make: "Mercedes", model: "C300", costPerDay: 150 },
  { id: "4", make: "Toyota", model: "Camry", costPerDay: 90 },
  { id: "5", make: "Honda", model: "Civic", costPerDay: 80 },
  { id: "6", make: "Ford", model: "Mustang", costPerDay: 200 },
];

export default function RentCarScreen() {
  const [days, setDays] = useState("");
  const router = useRouter();

  const handleBook = (car: Car) => {
    if (!days) return;
    const total = car.costPerDay * parseInt(days);
    router.push({
      pathname: "/Confirmation",
      params: { make: car.make, model: car.model, days, total },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Available Cars</Text>
      <TextInput
        style={styles.input}
        placeholder="Number of days"
        value={days}
        onChangeText={setDays}
        keyboardType="numeric"
      />
      <FlatList
        data={sampleCars}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.carItem}>
            <Text>
              {item.make} {item.model} - ${item.costPerDay}/day
            </Text>
            <Button title="Book" onPress={() => handleBook(item)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 20, fontWeight: "bold", marginBottom: 15 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 5 },
  carItem: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
});
