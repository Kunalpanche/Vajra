import { View, Text, TouchableOpacity, StyleSheet } from "react-native"

export default function BottomTabs({ theme, activeTab, switchTab }) {
  const tabs = [
    { name: "Home", icon: "🏠" },
    { name: "Stats", icon: "📊" },
    { name: "History", icon: "📋" },
    { name: "Profile", icon: "👤" },
  ]

  return (
    <View style={[styles.container, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
      {tabs.map((tab) => (
        <TouchableOpacity key={tab.name} style={styles.tab} onPress={() => switchTab(tab.name)}>
          <View style={[styles.iconContainer, activeTab === tab.name && { backgroundColor: theme.accent + "30" }]}>
            <Text style={styles.icon}>{tab.icon}</Text>
          </View>
          <Text style={[styles.label, { color: activeTab === tab.name ? theme.accent : theme.textSecondary }]}>
            {tab.name}
          </Text>
          {activeTab === tab.name && <View style={[styles.indicator, { backgroundColor: theme.accent }]} />}
        </TouchableOpacity>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  tab: {
    alignItems: "center",
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    fontSize: 22,
  },
  label: {
    fontSize: 12,
    marginTop: 4,
  },
  indicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 4,
  },
})
