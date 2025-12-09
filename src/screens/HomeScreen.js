import {View,Text,ScrollView,TouchableOpacity,StyleSheet,
} from "react-native";
import { useState, useEffect } from "react";
import Slider from "@react-native-community/slider";
import BarChart from "../components/BarChart";
import Constants from "expo-constants";

const DEVICE_ID = Constants.expoConfig.extra.deviceId;
const TB_URL = Constants.expoConfig.extra.tbUrl;
const TOKEN = Constants.expoConfig.extra.token;


export default function HomeScreen({ theme, toggleTheme, isDark }) {
  // TELEMETRY
  const [telemetry, setTelemetry] = useState({
    voltage: "--",
    current: "--",
    power: "--",
    energy: "--",
  });

  const [energyStats, setEnergyStats] = useState({
    today: 0,
    yesterday: 0,
    changePercent: 0,
  });

  // POWER LIMIT STATES
  const [powerLimit, setPowerLimit] = useState(4);
  const [savedPowerLimit, setSavedPowerLimit] = useState(4);
  const [limitError, setLimitError] = useState("");

  // 🔥 NEW: Relay state
  const [relayState, setRelayState] = useState(false);

  // ================== FETCH TELEMETRY ==================
  const fetchTelemetry = async () => {
    try {
      const response = await fetch(
        `${TB_URL}/api/plugins/telemetry/DEVICE/${DEVICE_ID}/values/timeseries`,
        { headers: { "X-Authorization": `Bearer ${TOKEN}` } }
      );

      const data = await response.json();

      const latest = {
        voltage: data.voltage?.[data.voltage.length - 1]?.value ?? "--",
        current: data.current?.[data.current.length - 1]?.value ?? "--",
        power: data.power?.[data.power.length - 1]?.value ?? "--",
        energy: data.energy?.[data.energy.length - 1]?.value ?? "--",
      };

      setTelemetry(latest);

      // Energy calculations (same as before)
      if (data.energy && data.energy.length > 0) {
        const now = new Date();
        const today = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate()
        );
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        const todayTotal = data.energy
          .filter((x) => new Date(parseInt(x.ts)) >= today)
          .reduce((a, b) => a + parseFloat(b.value || 0), 0);

        const yesterdayTotal = data.energy
          .filter((x) => {
            const d = new Date(parseInt(x.ts));
            return d >= yesterday && d < today;
          })
          .reduce((a, b) => a + parseFloat(b.value || 0), 0);

        const changePercent =
          yesterdayTotal > 0
            ? ((todayTotal - yesterdayTotal) / yesterdayTotal) * 100
            : 0;

        setEnergyStats({
          today: todayTotal,
          yesterday: yesterdayTotal,
          changePercent,
        });
      }
    } catch (err) {
      console.log("Telemetry Fetch Error:", err.message);
    }
  };

  // ================== FETCH POWER LIMIT ==================
  const fetchPowerLimit = async () => {
    try {
      const res = await fetch(
        `${TB_URL}/api/plugins/telemetry/DEVICE/${DEVICE_ID}/values/attributes?sharedKeys=power_limit`,
        { headers: { "X-Authorization": `Bearer ${TOKEN}` } }
      );

      const data = await res.json();

      if (data.shared?.power_limit?.length > 0) {
        const val = parseFloat(data.shared.power_limit[0].value);
        setPowerLimit(val);
        setSavedPowerLimit(val);
      }
    } catch (err) {
      console.log("Power Limit Error:", err.message);
    }
  };

  // ================== 🔥 FETCH RELAY STATE ==================
  const fetchRelayState = async () => {
    try {
      const res = await fetch(
        `${TB_URL}/api/plugins/telemetry/DEVICE/${DEVICE_ID}/values/attributes?sharedKeys=relay_state`,
        { headers: { "X-Authorization": `Bearer ${TOKEN}` } }
      );

      const data = await res.json();

      if (data.shared?.relay_state?.length > 0) {
        setRelayState(data.shared.relay_state[0].value);
      }
    } catch (err) {
      console.log("Relay Fetch Error:", err.message);
    }
  };

  // ================== UPDATE POWER LIMIT ==================
  const updatePowerLimit = async (value) => {
    try {
      const res = await fetch(
        `${TB_URL}/api/plugins/telemetry/DEVICE/${DEVICE_ID}/SHARED_SCOPE`,
        {
          method: "POST",
          headers: {
            "X-Authorization": `Bearer ${TOKEN}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ power_limit: Number(value) }),
        }
      );

      if (!res.ok) throw new Error("Update failed");

      setSavedPowerLimit(value);
    } catch (err) {
      setLimitError("Unable to update.");
    }
  };

  // ================== 🔥 UPDATE RELAY STATE ==================
  const updateRelayState = async (state) => {
    try {
      const res = await fetch(
        `${TB_URL}/api/plugins/telemetry/DEVICE/${DEVICE_ID}/SHARED_SCOPE`,
        {
          method: "POST",
          headers: {
            "X-Authorization": `Bearer ${TOKEN}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ relay_state: state }),
        }
      );

      if (!res.ok) throw new Error("Relay update failed");

      setRelayState(state);
    } catch (err) {
      console.log("Relay Update Error:", err.message);
    }
  };

  // ================== INITIAL LOAD ==================
  useEffect(() => {
    fetchTelemetry();
    fetchPowerLimit();
    fetchRelayState(); // 🔥 NEW

    const interval = setInterval(fetchTelemetry, 1000);
    return () => clearInterval(interval);
  }, []);

  // UI DATA
  const stats = [
    { label: "Voltage", value: telemetry.voltage, unit: "V", icon: "V" },
    { label: "Current", value: telemetry.current, unit: "A", icon: "A" },
    { label: "Power", value: telemetry.power, unit: "kW", icon: "W" },
  ];

  const chartData = [
    { label: "Voltage", value: Number(telemetry.voltage) || 0, active: true },
    { label: "Current", value: Number(telemetry.current) || 0, active: true },
    { label: "Power", value: Number(telemetry.power) || 0, active: true },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* ================= HEADER (UNCHANGED) ================= */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: theme.textSecondary }]}>
            Welcome home,
          </Text>
          <Text style={[styles.name, { color: theme.text }]}>Admin</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={[
              styles.iconButton,
              { backgroundColor: theme.card, borderColor: theme.cardBorder },
            ]}
            onPress={toggleTheme}
          >
            <Text style={{ color: theme.text }}>{isDark ? "☀" : "🌙"}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.iconButton,
              { backgroundColor: theme.card, borderColor: theme.cardBorder },
            ]}
          >
            <Text style={{ color: theme.text }}>🔔</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ================= MAIN ENERGY CARD (UNCHANGED) ================= */}
      <View
        style={[
          styles.mainCard,
          { backgroundColor: theme.card, borderColor: theme.accent },
        ]}
      >
        <View style={styles.mainCardContent}>
          <View>
            <Text style={[styles.mainCardDate, { color: theme.textSecondary }]}>
              Today
            </Text>
            <Text
              style={[styles.mainCardLabel, { color: theme.textSecondary }]}
            >
              Energy Usage
            </Text>
            <View style={styles.mainCardValue}>
              <Text style={[styles.mainCardNumber, { color: theme.text }]}>
                {energyStats.today.toFixed(1)}
              </Text>
              <Text
                style={[styles.mainCardUnit, { color: theme.textSecondary }]}
              >
                kWh
              </Text>
            </View>
            <Text
              style={[
                styles.mainCardChange,
                {
                  color:
                    energyStats.changePercent >= 0 ? "#ff6b6b" : theme.accent,
                },
              ]}
            >
              {Math.abs(energyStats.changePercent).toFixed(1)}%
              {energyStats.changePercent >= 0 ? " more" : " less"} than
              yesterday
            </Text>
          </View>

          <View style={[styles.energyIcon, { backgroundColor: theme.accent }]}>
            <Text style={styles.energyIconText}>⚡</Text>
          </View>
        </View>
      </View>

      {/* ================= STATS ROW (UNCHANGED) ================= */}
      <View style={styles.statsRow}>
        {stats.map((s, i) => (
          <View
            key={i}
            style={[
              styles.statCard,
              { backgroundColor: theme.card, borderColor: theme.cardBorder },
            ]}
          >
            <View style={[styles.statIcon, { backgroundColor: theme.bg }]}>
              <Text style={[styles.statIconText, { color: theme.accent }]}>
                {s.icon}
              </Text>
            </View>
            <Text style={[styles.statValue, { color: theme.text }]}>
              {s.value}
            </Text>
            <Text style={[styles.statUnit, { color: theme.textSecondary }]}>
              {s.unit}
            </Text>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
              {s.label}
            </Text>
          </View>
        ))}
      </View>

      {/* ================= REAL-TIME CHART (UNCHANGED) ================= */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Real-time Metrics
        </Text>
        <BarChart data={chartData} theme={theme} />
      </View>

      {/* ================= POWER LIMIT CONTROL (UNCHANGED) ================= */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Power Limit Control
        </Text>

        <View style={styles.sliderRow}>
          <Text style={{ color: theme.textSecondary }}>0 W</Text>
          <Text style={{ color: theme.textSecondary }}>20 W</Text>
        </View>

        <Slider
          style={{ width: "100%", height: 40 }}
          minimumValue={0}
          maximumValue={20}
          step={0.5}
          value={powerLimit}
          onValueChange={setPowerLimit}
          minimumTrackTintColor={theme.accent}
          maximumTrackTintColor={theme.cardBorder}
          thumbTintColor={theme.accent}
        />

        <View style={styles.limitRow}>
          <Text style={{ color: theme.textSecondary }}>Selected limit:</Text>
          <Text style={{ color: theme.text, fontWeight: "bold" }}>
            {powerLimit.toFixed(1)} W
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.viewButton,
            {
              marginTop: 10,
              backgroundColor: theme.card,
              borderColor: theme.cardBorder,
            },
          ]}
          onPress={() => updatePowerLimit(powerLimit)}
        >
          <Text style={[styles.viewButtonText, { color: theme.text }]}>
            Save to Device
          </Text>
        </TouchableOpacity>

        {limitError ? (
          <Text style={{ color: "#ff6b6b" }}>{limitError}</Text>
        ) : null}
      </View>

      {/* ================= 🔥 NEW RELAY TOGGLE SECTION (SMALL + SIMPLE) ================= */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Relay Control
        </Text>

        <TouchableOpacity
          style={[
            styles.viewButton,
            {
              backgroundColor: relayState ? "#4CAF50" : "#FF5252",
              borderColor: theme.cardBorder,
              marginTop: 10,
            },
          ]}
          onPress={() => updateRelayState(!relayState)}
        >
          <Text style={[styles.viewButtonText, { color: "white" }]}>
            {relayState ? "Turn OFF" : "Turn ON"}
          </Text>
        </TouchableOpacity>

        <Text style={{ color: theme.textSecondary, marginTop: 8 }}>
          Relay is currently:{" "}
          <Text style={{ fontWeight: "bold", color: theme.text }}>
            {relayState ? "ON" : "OFF"}
          </Text>
        </Text>
      </View>

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
}

// ============================= STYLES (UNCHANGED) =============================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  greeting: { fontSize: 14 },
  name: { fontSize: 24, fontWeight: "bold" },
  headerRight: { flexDirection: "row", gap: 12 },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  mainCard: { borderRadius: 20, borderWidth: 1, padding: 20, marginBottom: 20 },
  mainCardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  mainCardDate: { fontSize: 12 },
  mainCardLabel: { fontSize: 14, marginTop: 4 },
  mainCardValue: { flexDirection: "row", alignItems: "flex-end", marginTop: 8 },
  mainCardNumber: { fontSize: 40, fontWeight: "bold" },
  mainCardUnit: { fontSize: 16, marginLeft: 4, marginBottom: 8 },
  mainCardChange: { fontSize: 12, marginTop: 4 },
  energyIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  energyIconText: { fontSize: 28 },
  viewButton: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    alignItems: "center",
  },
  viewButtonText: { fontSize: 14, fontWeight: "600" },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    alignItems: "center",
    marginHorizontal: 4,
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  statIconText: { fontSize: 16, fontWeight: "bold" },
  statValue: { fontSize: 20, fontWeight: "bold" },
  statUnit: { fontSize: 12 },
  statLabel: { fontSize: 10, marginTop: 4 },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 16 },
  sliderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  limitRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  bottomSpacer: { height: 90 },
});
