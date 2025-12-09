"use client"
import { View, Text, StyleSheet } from "react-native"
import { useTheme } from "../context/ThemeContext"

export default function StatCard({ title, value, unit, icon }) {
  const { theme } = useTheme()

  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
      <Text style={[styles.icon]}>{icon}</Text>
      <Text style={[styles.value, { color: theme.accent }]}>{value}</Text>
      <Text style={[styles.unit, { color: theme.textSecondary }]}>{unit}</Text>
      <Text style={[styles.title, { color: theme.textSecondary }]}>{title}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    alignItems: "center",
    marginHorizontal: 4,
  },
  icon: {
    fontSize: 24,
    marginBottom: 8,
  },
  value: {
    fontSize: 24,
    fontWeight: "700",
  },
  unit: {
    fontSize: 12,
    marginTop: 2,
  },
  title: {
    fontSize: 12,
    marginTop: 4,
  },
})
