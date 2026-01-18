import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";

export default function CreateHabitScreen() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [nature, setNature] = useState("");
  const [calendar, setCalendar] = useState("");

  return (
    <SafeAreaView style={styles.safe}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color="white" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Agendar hábito</Text>

        <View style={{ width: 26 }} />
      </View>

      {/* CARD */}
      <View style={styles.card}>
        {/* Nombre */}
        <Text style={styles.label}>Nombre</Text>
        <TextInput
          style={styles.input}
          placeholder="Value"
          placeholderTextColor="#AAA"
          value={name}
          onChangeText={setName}
        />

        {/* Naturaleza */}
        <Text style={styles.label}>Naturaleza</Text>
        <TextInput
          style={styles.input}
          placeholder="Value"
          placeholderTextColor="#AAA"
          value={nature}
          onChangeText={setNature}
        />

        {/* Calendario */}
        <Text style={styles.label}>Calendario</Text>
        <TextInput
          style={styles.input}
          placeholder="Value"
          placeholderTextColor="#AAA"
          value={calendar}
          onChangeText={setCalendar}
        />

        {/* Guardar */}
        <TouchableOpacity style={styles.saveButton}>
          <Text style={styles.saveText}>Guardar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#A7AEFF",
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    marginBottom: 20,
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    color: "white",
    fontSize: 20,
    fontWeight: "700",
  },

  card: {
    backgroundColor: "white",
    borderRadius: 22,
    padding: 20,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 12,
    marginBottom: 6,
    color: "#222",
  },

  input: {
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#333",
  },

  colorRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },

  colorDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
  },

  saveButton: {
    backgroundColor: "#5B5FC7",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },

  saveText: {
    color: "white",
    fontWeight: "700",
    fontSize: 15,
  },
});
