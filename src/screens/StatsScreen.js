"use client"

import { useState, useEffect } from "react"
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native"
import BarChart from "../components/BarChart"

const DEVICE_ID = "57d0f080-caa9-11f0-aedf-65a2559b1d36";
const TB_URL = "https://demo.thingsboard.io";
const TOKEN = "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJwY2hhZmxlOTAzQGdtYWlsLmNvbSIsInVzZXJJZCI6IjQxOWE1YWUwLWM5YWYtMTFmMC04NjlkLTk3MjZmNjBmMzVkMiIsInNjb3BlcyI6WyJURU5BTlRfQURNSU4iXSwic2Vzc2lvbklkIjoiNjA4NmUwM2YtYTk4Ni00OWI3LWIzNmEtZmNjMjFhYjhiMGIxIiwiZXhwIjoxNzY2MDE1NDc2LCJpc3MiOiJ0aGluZ3Nib2FyZC5pbyIsImlhdCI6MTc2NDIxNTQ3NiwiZmlyc3ROYW1lIjoiUGl5dXNoIiwibGFzdE5hbWUiOiJDaGFmbGUiLCJlbmFibGVkIjp0cnVlLCJwcml2YWN5UG9saWN5QWNjZXB0ZWQiOnRydWUsImlzUHVibGljIjpmYWxzZSwidGVuYW50SWQiOiI0MTdkZjk0MC1jOWFmLTExZjAtODY5ZC05NzI2ZjYwZjM1ZDIiLCJjdXN0b21lcklkIjoiMTM4MTQwMDAtMWRkMi0xMWIyLTgwODAtODA4MDgwODA4MDgwIn0.knsnpq0zvRgDHAcuxSF1mTeCbzR0oVNpM1OOeLX3BegPWqOAOe00yU1U-odqhW3HQilS3yH7VSo5h618jjmO1g";

export default function StatsScreen({ theme }) {
  const [period, setPeriod] = useState("week")
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [telemetry, setTelemetry] = useState({
    voltage: "--",
    current: "--",
    power: "--",
    energy: "--"
  })
  const [chartData, setChartData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const periods = ["today", "yesterday", "week"]
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  const hours = Array.from({length: 24}, (_, i) => i.toString().padStart(2, '0'))

  const fetchTelemetry = async (isInitial = false) => {
    if (isInitial) setLoading(true)
    setError(null)
    try {
      // Fetch historical data for the past 7 days to build charts
      const endTs = Date.now()
      const startTs = endTs - (7 * 24 * 60 * 60 * 1000) // 7 days ago

      const response = await fetch(`${TB_URL}/api/plugins/telemetry/DEVICE/${DEVICE_ID}/values/timeseries?keys=voltage,current,power,energy&startTs=${startTs}&endTs=${endTs}&limit=10000`, {
        headers: { "X-Authorization": `Bearer ${TOKEN}` },
      })
      if (!response.ok) throw new Error('Failed to fetch telemetry data')
      const data = await response.json()

      // Get latest values
      const latest = {
        voltage: data.voltage && data.voltage.length > 0 ? data.voltage[data.voltage.length - 1].value : "--",
        current: data.current && data.current.length > 0 ? data.current[data.current.length - 1].value : "--",
        power: data.power && data.power.length > 0 ? data.power[data.power.length - 1].value : "--",
        energy: data.energy && data.energy.length > 0 ? data.energy[data.energy.length - 1].value : "--"
      }
      setTelemetry(latest)

      // Aggregate chart data based on period
      let aggregatedData = []
      let labels = []

      if (period === "week") {
        labels = weekDays
        const now = new Date()
        aggregatedData = weekDays.map((_, index) => {
          const date = new Date(now)
          date.setDate(now.getDate() - (6 - index))
          const dayStr = date.toDateString()
          const dayData = data.energy ? data.energy.filter(item => new Date(parseInt(item.ts)).toDateString() === dayStr) : []
          return dayData.reduce((sum, item) => sum + parseFloat(item.value || 0), 0)
        })
      } else {
        labels = hours
        const targetDate = period === "today" ? new Date() : new Date(Date.now() - 24 * 60 * 60 * 1000)
        const dayStr = targetDate.toDateString()
        const dayData = data.energy ? data.energy.filter(item => new Date(parseInt(item.ts)).toDateString() === dayStr) : []
        aggregatedData = hours.map(hour => {
          const hourData = dayData.filter(item => new Date(parseInt(item.ts)).getHours() === hour)
          return hourData.reduce((sum, item) => sum + parseFloat(item.value || 0), 0)
        })
      }

      setChartData(aggregatedData)
    } catch (err) {
      setError(err.message)
    } finally {
      if (isInitial) setLoading(false)
    }
  }

  useEffect(() => {
    fetchTelemetry(true)
  }, [period])

  useEffect(() => {
    const interval = setInterval(() => {
      fetchTelemetry()
    }, 1000)
    return () => clearInterval(interval)
  }, [period])

  const devices = [
    { name: "Smart Lamp", count: "7 Devices", kwh: "326" },
    { name: "Speakers", count: "3 Devices", kwh: "244" },
    { name: "Smart TV", count: "2 Devices", kwh: "178" },
    { name: "AC Unit", count: "2 Devices", kwh: "412" },
  ]

  const labels = period === "week" ? weekDays : hours
  const maxValue = Math.max(...chartData)

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.bg, justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={theme.accent} />
        <Text style={[styles.loadingText, { color: theme.text }]}>Loading telemetry data...</Text>
      </View>
    )
  }

  if (error) {
    return (
      <View style={[styles.container, { backgroundColor: theme.bg, justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={[styles.errorText, { color: theme.text }]}>Error: {error}</Text>
        <TouchableOpacity onPress={fetchTelemetry} style={[styles.retryButton, { backgroundColor: theme.accent }]}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.bg }]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Statistics</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>November 2025</Text>
      </View>

      <View style={styles.summaryRow}>
        <View style={[styles.summaryCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={[styles.summaryIcon, { backgroundColor: theme.accent }]}>
            <Text style={styles.summaryIconText}>⚡</Text>
          </View>
          <Text style={[styles.summaryValue, { color: theme.text }]}>{telemetry.voltage}</Text>
          <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Voltage (V)</Text>
        </View>
        <View style={[styles.summaryCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={[styles.summaryIcon, { backgroundColor: theme.accent }]}>
            <Text style={styles.summaryIconText}>⚡</Text>
          </View>
          <Text style={[styles.summaryValue, { color: theme.text }]}>{telemetry.current}</Text>
          <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Current (A)</Text>
        </View>
      </View>

      <View style={styles.summaryRow}>
        <View style={[styles.summaryCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={[styles.summaryIcon, { backgroundColor: theme.accent }]}>
            <Text style={styles.summaryIconText}>⚡</Text>
          </View>
          <Text style={[styles.summaryValue, { color: theme.text }]}>{telemetry.power}</Text>
          <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Power (W)</Text>
        </View>
        <View style={[styles.summaryCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={[styles.summaryIcon, { backgroundColor: theme.accent }]}>
            <Text style={styles.summaryIconText}>⚡</Text>
          </View>
          <Text style={[styles.summaryValue, { color: theme.text }]}>{telemetry.energy}</Text>
          <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Energy (kWh)</Text>
        </View>
      </View>

      <View style={[styles.chartCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <View style={styles.chartHeader}>
          <Text style={[styles.chartTitle, { color: theme.text }]}>Activities</Text>
          <View style={styles.periodButtons}>
            {periods.map((p, index) => (
              <TouchableOpacity
                key={p}
                onPress={() => setPeriod(p)}
                style={[
                  styles.periodButton,
                  { backgroundColor: period === p ? theme.accent : theme.bg, borderColor: theme.cardBorder }
                ]}
              >
                <Text style={[styles.periodText, { color: period === p ? '#fff' : theme.accent }]}>
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <BarChart
          data={chartData.map((value, index) => ({
            value,
            label: labels[index],
            active: index === selectedIndex
          }))}
          theme={theme}
          onBarPress={(index) => setSelectedIndex(index)}
        />

        <View style={styles.chartTooltip}>
          <View style={[styles.tooltipDot, { backgroundColor: theme.accent }]} />
          <Text style={[styles.tooltipText, { color: theme.text }]}>
            {period === "week" ? `${labels[selectedIndex]}: ` : `${labels[selectedIndex]}:00: `}
            {chartData[selectedIndex] || 0} kWh
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Device Power Consumption</Text>
        {devices.map((device, index) => (
          <View key={index} style={[styles.deviceItem, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <View style={[styles.deviceIcon, { backgroundColor: theme.bg }]}>
              <Text>💡</Text>
            </View>
            <View style={styles.deviceInfo}>
              <Text style={[styles.deviceName, { color: theme.text }]}>{device.name}</Text>
              <Text style={[styles.deviceCount, { color: theme.textSecondary }]}>{device.count}</Text>
            </View>
            <View style={styles.deviceKwh}>
              <Text style={[styles.kwhValue, { color: theme.text }]}>{device.kwh}</Text>
              <Text style={[styles.kwhLabel, { color: theme.textSecondary }]}>kWh</Text>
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
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  summaryCard: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginHorizontal: 4,
    alignItems: "center",
  },
  summaryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  summaryIconText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
  },
  summaryValue: {
    fontSize: 28,
    fontWeight: "bold",
  },
  summaryLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  chartCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
    marginBottom: 24,
  },
  chartHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  periodButtons: {
    flexDirection: "row",
  },
  periodButton: {
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginLeft: 8,
  },
  periodText: {
    fontSize: 12,
    fontWeight: "600",
  },
  loadingText: {
    fontSize: 16,
    marginTop: 10,
  },
  errorText: {
    fontSize: 16,
    marginBottom: 20,
  },
  retryButton: {
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  retryText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  chart: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 150,
    marginBottom: 12,
  },
  barContainer: {
    flex: 1,
    alignItems: "center",
  },
  barWrapper: {
    width: 24,
    height: 120,
    justifyContent: "flex-end",
  },
  bar: {
    width: "100%",
    borderRadius: 12,
    minHeight: 8,
  },
  dayLabel: {
    fontSize: 12,
    marginTop: 8,
  },
  chartTooltip: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  tooltipDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  tooltipText: {
    fontSize: 14,
    fontWeight: "bold",
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  deviceItem: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
  },
  deviceIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  deviceInfo: {
    flex: 1,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: "600",
  },
  deviceCount: {
    fontSize: 12,
    marginTop: 2,
  },
  deviceKwh: {
    alignItems: "flex-end",
  },
  kwhValue: {
    fontSize: 18,
    fontWeight: "bold",
  },
  kwhLabel: {
    fontSize: 12,
  },
  bottomSpacer: {
    height: 100,
  },
})
