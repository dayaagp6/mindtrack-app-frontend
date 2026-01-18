import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";

interface Habit {
  id: string;
  title: string;
  frequency: string;
  completedToday: boolean;
}

export default function HabitsListScreen() {
  const router = useRouter();

  // 🔌 Backend aquí
  const habits: Habit[] = []; // ← vendrán del backend

  const renderItem = ({ item }: { item: Habit }) => (
    <View style={styles.card}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.frequency}</Text>
      </View>

      <View style={styles.actions}>
        {/* Check */}
        <Ionicons
          name={
            item.completedToday
              ? "checkmark-circle"
              : "checkmark-circle-outline"
          }
          size={28}
          color="#2ecc71"
        />

        {/* Settings */}
        <TouchableOpacity style={{ marginLeft: 12 }}>
          <Ionicons name="settings-outline" size={24} color="#333" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tu lista de hábitos</Text>
      </View>

      {/* Lista */}
      <FlatList
        data={habits}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>
              Aún no tienes hábitos registrados
            </Text>
          </View>
        }
      />

      {/* Add button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push("/create-habit")}
      >
        <Ionicons name="add" size={32} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#A5AEFF",
  },

  header: {
    backgroundColor: "#5661D9",
    padding: 20,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },

  headerTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 10,
  },

  list: {
    padding: 20,
    paddingBottom: 120,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  textContainer: {
    flex: 1,
  },

  title: {
    fontSize: 16,
    fontWeight: "700",
  },

  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: "#666",
  },

  actions: {
    flexDirection: "row",
    alignItems: "center",
  },

  fab: {
    position: "absolute",
    bottom: 30,
    alignSelf: "center",
    backgroundColor: "#5B5FEA",
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    elevation: 0,
  },

  empty: {
    marginTop: 80,
    alignItems: "center",
  },

  emptyText: {
    color: "#444",
    fontSize: 16,
  },
});
