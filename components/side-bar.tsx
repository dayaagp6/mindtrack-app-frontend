import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";

const { width, height } = Dimensions.get("window");

export default function Sidebar({ onClose }: { onClose: () => void }) {
  const menuItems = [
    { label: "Perfil" },
    { label: "Hoy" },
    { label: "Retos" },
    { label: "Notificaciones" },
    { label: "BodyDoubling" },
    { label: "Ajustes" },
  ];

  return (
    <View style={styles.overlay}>
      <TouchableOpacity style={styles.backdrop} onPress={onClose} />
      
      <View style={styles.sidebar}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Menú</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeIcon}>✕</Text>
          </TouchableOpacity>
        </View>

        {/* Card superior con racha */}
        <View style={styles.streakCard}>
          <View style={styles.fireIconContainer}>
            <Text style={styles.fireIcon}>🔥</Text>
          </View>
          <View style={styles.streakInfo}>
            <Text style={styles.streakNumber}>11 días</Text>
            <Text style={styles.streakLabel}>Racha actual</Text>
          </View>
        </View>

        {/* Items del menú */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              activeOpacity={0.7}
            >
              <View style={styles.menuItemLeft}>
                <Text style={styles.menuText}>{item.label}</Text>
              </View>
              <Text style={styles.arrowIcon}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Footer */}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row-reverse", // ← Cambiado a row-reverse
    zIndex: 1000,
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  },
  sidebar: {
    width: width * 0.8,
    backgroundColor: "#F8F9FF",
    paddingTop: height * 0.05,
    shadowColor: "#000",
    shadowOffset: { width: -2, height: 0 }, // ← Cambiado para sombra a la izquierda
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },
 
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: "#E8EBFF",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#2D3748",
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F1F3FF",
    justifyContent: "center",
    alignItems: "center",
  },
  closeIcon: {
    fontSize: 18,
    color: "#4A5568",
    fontWeight: "600",
  },
  streakCard: {
    backgroundColor: "white",
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 32,
    borderRadius: 20,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#A8B1FF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: "#E8EBFF",
  },
  fireIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 25,
    backgroundColor: "#FFE9D9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  fireIcon: {
    fontSize: 20,
  },
  streakInfo: {
    flex: 1,
  },
  streakNumber: {
    fontSize: 28,
    fontWeight: "900",
    color: "#2D3748",
  },
  streakLabel: {
    fontSize: 14,
    color: "#718096",
    marginTop: 4,
  },
  menuContainer: {
    paddingHorizontal: 20,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F3FF",
  },
  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  menuIcon: {
    fontSize: 20,
    marginRight: 16,
    width: 24,
    textAlign: "center",
  },
  menuText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2D3748",
  },
  arrowIcon: {
    fontSize: 24,
    color: "#CBD5E0",
    fontWeight: "300",
  },
});