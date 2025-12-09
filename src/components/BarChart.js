"use client"
import { View, Text, StyleSheet } from "react-native"

export default function BarChart({ data, theme }) {

  const maxValue = Math.max(...data.map((d) => d.value))

  return (
    <View style={styles.container}>
      <View style={styles.chart}>
        {data.map((item, index) => {
          const height = (item.value / maxValue) * 120
          return (
            <View key={index} style={styles.barContainer}>
              <Text style={[styles.barValue, { color: theme.textSecondary }]}>{item.value}</Text>
              <View
                style={[
                  styles.bar,
                  {
                    height: height,
                    backgroundColor: item.active ? theme.accent : theme.cardBorder,
                  },
                ]}
              />
              <Text style={[styles.barLabel, { color: item.active ? theme.accent : theme.textSecondary }]}>
                {item.label}
              </Text>
            </View>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
  },
  chart: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 160,
    paddingHorizontal: 10,
  },
  barContainer: {
    alignItems: "center",
    flex: 1,
  },
  bar: {
    width: 24,
    borderRadius: 12,
    marginBottom: 8,
  },
  barLabel: {
    fontSize: 12,
    fontWeight: "500",
  },
  barValue: {
    fontSize: 10,
    marginBottom: 4,
  },
})
