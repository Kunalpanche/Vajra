"use client"

import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Switch } from "react-native"

export default function ProfileScreen({ theme, toggleTheme, isDark, navigate }) {
  const menuItems = [
    { icon: "👤", label: "Edit Profile" },
    { icon: "🔔", label: "Notifications" },
    { icon: "🔒", label: "Security" },
    { icon: "❓", label: "Help & Support" },
    { icon: "ℹ️", label: "About" },
  ]

  const handleLogout = () => {
    navigate("Login")
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.bg }]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Profile</Text>
      </View>

      <View style={[styles.profileCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <View style={[styles.avatarContainer, { backgroundColor: theme.accent }]}>
          <Text style={styles.avatarText}>A</Text>
        </View>
        <Text style={[styles.profileName, { color: theme.text }]}>Admin User</Text>
        <Text style={[styles.profileEmail, { color: theme.textSecondary }]}>admin@vajra.com</Text>
        <TouchableOpacity style={[styles.editButton, { borderColor: theme.accent }]}>
          <Text style={[styles.editButtonText, { color: theme.accent }]}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.settingsCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <Text style={styles.settingIcon}>{isDark ? "🌙" : "☀️"}</Text>
            <Text style={[styles.settingLabel, { color: theme.text }]}>Dark Mode</Text>
          </View>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: theme.cardBorder, true: theme.accent }}
            thumbColor="#fff"
          />
        </View>
      </View>

      <View style={[styles.menuCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.menuItem,
              index !== menuItems.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.cardBorder },
            ]}
          >
            <View style={styles.menuLeft}>
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={[styles.menuLabel, { color: theme.text }]}>{item.label}</Text>
            </View>
            <Text style={[styles.menuArrow, { color: theme.textSecondary }]}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={[styles.logoutButton, { backgroundColor: "#ef4444" }]} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <Text style={[styles.version, { color: theme.textSecondary }]}>Version 1.0.0</Text>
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
  profileCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 24,
    alignItems: "center",
    marginBottom: 20,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
  },
  profileName: {
    fontSize: 20,
    fontWeight: "bold",
  },
  profileEmail: {
    fontSize: 14,
    marginTop: 4,
  },
  editButton: {
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 24,
    paddingVertical: 8,
    marginTop: 16,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
  settingsCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  settingIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  settingLabel: {
    fontSize: 16,
  },
  menuCard: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
    marginBottom: 20,
  },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  menuIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  menuLabel: {
    fontSize: 16,
  },
  menuArrow: {
    fontSize: 24,
  },
  logoutButton: {
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  version: {
    textAlign: "center",
    fontSize: 12,
    marginTop: 20,
  },
  bottomSpacer: {
    height: 100,
  },
})
