// src/screens/SettingsScreen.tsx
import React from "react";
import { View, Text, Switch, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";  // ✅ fixed import
import { useSettings } from "../context/settingcontext";

export default function SettingsScreen() {
  const { unit, setUnit, category, setCategory } = useSettings();

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Temperature Unit</Text>
      <View style={styles.row}>
        <Text>Celsius (°C)</Text>
        <Switch
          value={unit === "imperial"}
          onValueChange={() =>
            setUnit(unit === "metric" ? "imperial" : "metric")
          }
        />
        <Text>Fahrenheit (°F)</Text>
      </View>

      <Text style={styles.label}>News Category</Text>
      <Picker
        selectedValue={category}
        onValueChange={(val) => setCategory(val)}
        style={styles.picker}
      >
        <Picker.Item label="General" value="general" />
        <Picker.Item label="Business" value="business" />
        <Picker.Item label="Technology" value="technology" />
        <Picker.Item label="Sports" value="sports" />
        <Picker.Item label="Entertainment" value="entertainment" />
        <Picker.Item label="Health" value="health" />
        <Picker.Item label="Science" value="science" />
      </Picker>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  row: { flexDirection: "row", alignItems: "center", marginVertical: 10 },
  label: { fontSize: 16, fontWeight: "bold", marginTop: 20 },
  picker: { marginVertical: 10 },
});

