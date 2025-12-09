"use client"

import { useState } from "react"
import { StatusBar } from "expo-status-bar"
import { View, StyleSheet } from "react-native"

import SplashScreen from "./src/screens/SplashScreen"
import LoginScreen from "./src/screens/LoginScreen"
import HomeScreen from "./src/screens/HomeScreen"
import StatsScreen from "./src/screens/StatsScreen"
import HistoryScreen from "./src/screens/HistoryScreen"
import ProfileScreen from "./src/screens/ProfileScreen"
import BottomTabs from "./src/components/BottomTabs"

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("Splash")
  const [activeTab, setActiveTab] = useState("Home")
  const [isDark, setIsDark] = useState(true)

  const theme = {
    bg: isDark ? "#0a0a0a" : "#f5f5f5",
    card: isDark ? "#1a1a1a" : "#ffffff",
    cardBorder: isDark ? "#2a2a2a" : "#e0e0e0",
    text: isDark ? "#ffffff" : "#000000",
    textSecondary: isDark ? "#888888" : "#666666",
    accent: "#10b981",
    accentDark: "#059669",
  }

  const navigate = (screen) => {
    setCurrentScreen(screen)
  }

  const switchTab = (tab) => {
    setActiveTab(tab)
  }

  const toggleTheme = () => {
    setIsDark(!isDark)
  }

  const renderScreen = () => {
    if (currentScreen === "Splash") {
      return <SplashScreen theme={theme} navigate={navigate} />
    }
    if (currentScreen === "Login") {
      return <LoginScreen theme={theme} navigate={navigate} />
    }
    if (currentScreen === "Main") {
      return (
        <View style={[styles.mainContainer, { backgroundColor: theme.bg }]}>
          <View style={styles.screenContainer}>
            {activeTab === "Home" && <HomeScreen theme={theme} toggleTheme={toggleTheme} isDark={isDark} />}
            {activeTab === "Stats" && <StatsScreen theme={theme} />}
            {activeTab === "History" && <HistoryScreen theme={theme} />}
            {activeTab === "Profile" && (
              <ProfileScreen theme={theme} toggleTheme={toggleTheme} isDark={isDark} navigate={navigate} />
            )}
          </View>
          <BottomTabs theme={theme} activeTab={activeTab} switchTab={switchTab} />
        </View>
      )
    }
    return null
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar style={isDark ? "light" : "dark"} />
      {renderScreen()}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,
  },
  screenContainer: {
    flex: 1,
  },
})
