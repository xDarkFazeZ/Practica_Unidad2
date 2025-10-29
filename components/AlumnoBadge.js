import React from "react";
import { View, Text, StyleSheet } from "react-native";

// Componente propio que usa props
export default function AlumnoBadge({ nombre, verificado }) {
  return (
    <View style={[styles.badge, verificado ? styles.ok : styles.pending]}>
      <Text style={styles.title}>
        {verificado ? "Alumno verificado: " : "Alumno: "}
        <Text style={styles.name}>{nombre}</Text>
      </Text>
      <Text style={styles.note}>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    marginTop: 28,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
  },
  ok: { backgroundColor: "#ECFDF5", borderColor: "#34D399" },
  pending: { backgroundColor: "#FEF3C7", borderColor: "#F59E0B" },
  title: { fontSize: 14, color: "#111827" },
  name: { fontWeight: "700" },
  note: { marginTop: 6, fontSize: 12, color: "#374151" },
});
