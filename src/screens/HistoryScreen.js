"use client"

import { useState } from "react"
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native"

export default function HistoryScreen({ theme }) {
  const [selectedFilter, setSelectedFilter] = useState("All")

  const filters = ["All", "Today", "Week", "Month"]

  const historyData = [
    { date: "Nov 28, 2025", time: "09:00 AM", usage: "12.4", status: "normal" },
    { date: "Nov 28, 2025", time: "06:00 AM", usage: "8.2", status: "low" },
    { date: "Nov 27, 2025", time: "09:00 PM", usage: "18.6", status: "high" },
    { date: "Nov 27, 2025", time: "06:00 PM", usage: "15.2", status: "normal" },
    { date: "Nov 27, 2025", time: "03:00 PM", usage: "11.8", status: "normal" },
    { date: "Nov 27, 2025", time: "12:00 PM", usage: "14.5", status: "normal" },
    { date: "Nov 27, 2025", time: "09:00 AM", usage: "9.3", status: "low" },
    { date: "Nov 26, 2025", time: "09:00 PM", usage: "21.2", status: "high" },
    { date: "Nov 26, 2025", time: "06:00 PM", usage: "16.8", status: "normal" },
    { date: "Nov 26, 2025", time: "03:00 PM", usage: "13.4", status: "normal" },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case "high":
        return "#ef4444"
      case "low":
        return "#22c55e"
      default:
        return theme.accent
    }
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.bg }]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>History</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>Energy consumption logs</Text>
      </View>

      <View style={styles.filterRow}>
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.filterButton,
              {
                backgroundColor: selectedFilter === filter ? theme.accent : theme.card,
                borderColor: selectedFilter === filter ? theme.accent : theme.cardBorder,
              },
            ]}
            onPress={() => setSelectedFilter(filter)}
          >
            <Text style={[styles.filterText, { color: selectedFilter === filter ? "#fff" : theme.textSecondary }]}>
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={[styles.summaryCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Total Usage</Text>
          <Text style={[styles.summaryValue, { color: theme.text }]}>141.4 kWh</Text>
        </View>
        <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Average</Text>
          <Text style={[styles.summaryValue, { color: theme.text }]}>14.1 kWh</Text>
        </View>
        <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Peak</Text>
          <Text style={[styles.summaryValue, { color: theme.text }]}>21.2 kWh</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Recent Logs</Text>
        {historyData.map((item, index) => (
          <View
            key={index}
            style={[styles.historyItem, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
          >
            <View style={[styles.historyIcon, { backgroundColor: getStatusColor(item.status) + "20" }]}>
              <Text style={{ color: getStatusColor(item.status) }}>⚡</Text>
            </View>
            <View style={styles.historyInfo}>
              <Text style={[styles.historyDate, { color: theme.text }]}>{item.date}</Text>
              <Text style={[styles.historyTime, { color: theme.textSecondary }]}>{item.time}</Text>
            </View>
            <View style={styles.historyUsage}>
              <Text style={[styles.usageValue, { color: theme.text }]}>{item.usage}</Text>
              <Text style={[styles.usageUnit, { color: theme.textSecondary }]}>kWh</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + "20" }]}>
              <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>{item.status}</Text>
            </View>
          </View>
        ))}
      </View>
      <View style={styles.bottomSpacer} />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  filterRow: {
    flexDirection: "row",
    marginBottom: 20,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
  },
  filterText: {
    fontSize: 14,
    fontWeight: "500",
  },
  summaryCard: {
    flexDirection: "row",
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 24,
  },
  summaryItem: {
    flex: 1,
    alignItems: "center",
  },
  summaryLabel: {
    fontSize: 12,
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 4,
  },
  divider: {
    width: 1,
    height: "100%",
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  historyItem: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
  },
  historyIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  historyInfo: {
    flex: 1,
  },
  historyDate: {
    fontSize: 14,
    fontWeight: "600",
  },
  historyTime: {
    fontSize: 12,
    marginTop: 2,
  },
  historyUsage: {
    alignItems: "flex-end",
    marginRight: 12,
  },
  usageValue: {
    fontSize: 16,
    fontWeight: "bold",
  },
  usageUnit: {
    fontSize: 10,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 10,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  bottomSpacer: {
    height: 100,
  },
})
