"use client"
import { View, StyleSheet } from "react-native"
import { useTheme } from "../context/ThemeContext"

export default function GlassCard({ children, style, glow }) {
  const { theme } = useTheme()

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          borderColor: glow ? theme.accent : theme.cardBorder,
          shadowColor: glow ? theme.accent : "#000",
        },
        style,
      ]}
    >
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
})
