"use client"

import { useEffect } from "react"
import { View, Text, Image, StyleSheet } from "react-native"

export default function SplashScreen({ theme, navigate }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("Login")
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={[styles.logoContainer, { borderColor: theme.accent }]}>
        <Image source={require("../../assets/icon.png")} style={styles.logo} resizeMode="contain" />
      </View>
      <Text style={[styles.title, { color: theme.accent }]}>VAJRA</Text>
      <Text style={[styles.subtitle, { color: theme.textSecondary }]}>Smart Energy Monitoring System</Text>
      <View style={[styles.loadingBar, { backgroundColor: theme.cardBorder }]}>
        <View style={[styles.loadingProgress, { backgroundColor: theme.accent }]} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  logo: {
    width: 80,
    height: 80,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    letterSpacing: 4,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 40,
  },
  loadingBar: {
    width: 200,
    height: 4,
    borderRadius: 2,
    overflow: "hidden",
  },
  loadingProgress: {
    width: "60%",
    height: "100%",
    borderRadius: 2,
  },
})
