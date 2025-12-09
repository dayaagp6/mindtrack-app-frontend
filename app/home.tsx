import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import Add from '@/assets/images/add.svg';

const { width } = Dimensions.get("window");

// === Utilidad para obtener esta semana (lunes a domingo) ===
const getCurrentWeek = () => {
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0 = Domingo, 1 = Lunes...
  const monday = new Date(today);
  monday.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));

  return Array.from({ length: 7 }).map((_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
};

export default function HomeScreen() {
  const weekDays = getCurrentWeek();
  const today = new Date().getDate();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.hamburger}>
            <View style={styles.bar} />
            <View style={[styles.bar, { width: 20 }]} />
            <View style={[styles.bar, { width: 14 }]} />
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>HOY</Text>

          {/* Semana dinámica */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.weekStrip}
            contentContainerStyle={{ alignItems: "center" }}
          >
            {weekDays.map((date, i) => {
              const label = date.toLocaleDateString("es-ES", { weekday: "short" });
              const dayNumber = date.getDate();
              const isToday = dayNumber === today;

              return (
                <View
                  key={i}
                  style={[styles.dayPill, isToday && styles.dayPillActive]}
                >
                  <Text
                    style={[
                      styles.dayLabel,
                      isToday && styles.dayLabelActive,
                    ]}
                  >
                    {label.charAt(0).toUpperCase() + label.slice(1)}
                  </Text>

                  <Text
                    style={[
                      styles.dayNumber,
                      isToday && styles.dayNumberActive,
                    ]}
                  >
                    {dayNumber}
                  </Text>
                </View>
              );
            })}

            <Text style={styles.moreDays}>›››</Text>
          </ScrollView>

          {/* Cards */}
          {/* Card: Hábitos (Botón) */}
            <TouchableOpacity
            style={styles.card}
            activeOpacity={0.7}
            >
            <View style={styles.cardRow}>
                <View style={[styles.iconCircle, { backgroundColor: "#24aa60ff" }]}>
                <Ionicons name="checkmark" size={38} color="white" />
                </View>
                <View style={styles.cardText}>
                <Text style={styles.cardTitle}>Hábitos</Text>
                <Text style={styles.cardSubtitle}>Quiero construir</Text>
                </View>
            </View>
            </TouchableOpacity>

            {/* Card: Desafíos (Botón) */}
            <TouchableOpacity
            style={styles.card}
            activeOpacity={0.7}
            >
            <View style={styles.cardRow}>
                <View style={[styles.iconCircle, { backgroundColor: "#eb2225ff" }]}>
                <Ionicons name="close" size={38} color="white" />
                </View>
                <View style={styles.cardText}>
                <Text style={styles.cardTitle}>Desafíos</Text>
                <Text style={styles.cardSubtitle}>Quiero romper</Text>
                </View>
            </View>
            </TouchableOpacity>


          <View style={{ height: 100 }} />
        </ScrollView>

        {/* Floating add button */}
        <TouchableOpacity style={styles.fab}>
        <Add width={68} height={68} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#5B55C7" },
  container: { flex: 1, paddingHorizontal: 20 },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },
  hamburger: {
    padding: 8,
    marginTop: 24,
  },
  bar: {
    height: 3,
    width: 26,
    backgroundColor: "rgba(255,255,255,0.9)",
    marginBottom: 4,
    borderRadius: 2,
  },

  scrollContent: { paddingTop: 18, paddingBottom: 40 },
  title: { color: "white", fontSize: 18, fontWeight: "700", marginBottom: 12 },

  weekStrip: { marginBottom: 18 },
  dayPill: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.06)",
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  dayPillActive: {
    backgroundColor: "#9B6BFF",
    shadowColor: "#000",
    elevation: 6,
  },
  dayLabel: { color: "rgba(255,255,255,0.8)", fontSize: 12 },
  dayLabelActive: { color: "white" },
  dayNumber: { color: "rgba(255,255,255,0.9)", fontWeight: "700" },
  dayNumberActive: { color: "white", fontWeight: "800" },
  moreDays: { color: "rgba(255,255,255,0.7)", marginLeft: 8, fontSize: 18 },

  card: {
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
    width: width - 40,
  },
  cardRow: { flexDirection: "row", alignItems: "center" },
  iconCircle: {
    width: 66,
    height: 66,
    borderRadius: 33,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 18,
  },
  cardText: { flex: 1 },
  cardTitle: { color: "white", fontSize: 28, fontWeight: "800" },
  cardSubtitle: { color: "rgba(255,255,255,0.85)", fontSize: 16, marginTop: 4 },

  fab: {
    position: "absolute",
    alignSelf: "center",
    bottom: 28,
    width: 72,
    height: 72,
    alignItems: "center",
    justifyContent: "center",
  },
  fabPlus: { color: "white", fontSize: 36, fontWeight: "700" },
});
