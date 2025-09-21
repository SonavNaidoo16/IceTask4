import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, FlatList } from "react-native";

type Car = {
  id: string;
  make: string;
  model: string;
  costPerDay: number;
};

export default function AddCarScreen() {
  const [cars, setCars] = useState<Car[]>([]);
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [costPerDay, setCostPerDay] = useState("");

  const handleAddCar = () => {
    if (make && model && costPerDay) {
      const newCar: Car = {
        id: Date.now().toString(),
        make,
        model,
        costPerDay: parseFloat(costPerDay),
      };
      setCars([...cars, newCar]);
      setMake("");
      setModel("");
      setCostPerDay("");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add a New Car</Text>
      <TextInput style={styles.input} placeholder="Make" value={make} onChangeText={setMake} />
      <TextInput style={styles.input} placeholder="Model" value={model} onChangeText={setModel} />
      <TextInput
        style={styles.input}
        placeholder="Cost per day"
        value={costPerDay}
        onChangeText={setCostPerDay}
        keyboardType="numeric"
      />
      <Button title="Add Car" onPress={handleAddCar} />

      <FlatList
        data={cars}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text>
            {item.make} {item.model} - ${item.costPerDay}/day
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 20, fontWeight: "bold", marginBottom: 15 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 5 },
});
