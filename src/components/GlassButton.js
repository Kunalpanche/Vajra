"use client"
import { TouchableOpacity, Text, StyleSheet } from "react-native"
import { useTheme } from "../context/ThemeContext"

export default function GlassButton({ title, onPress, style, variant }) {
  const { theme } = useTheme()

  const isPrimary = variant === "primary"

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: isPrimary ? theme.accent : "transparent",
          borderColor: theme.accent,
        },
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.text, { color: isPrimary ? "#000" : theme.accent }]}>{title}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    borderWidth: 2,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 16,
    fontWeight: "700",
  },
})
