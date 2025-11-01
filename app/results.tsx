import { useEffect } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Text, View, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { width } = Dimensions.get("window");

export default function ResultsPage() {
  const params = useLocalSearchParams();
  const router = useRouter();

  const {
    fieldName,
    soilTemp,
    moisture,
    phLevel,
    soilType,
    cropType,
  } = params;

  const tempValue = parseFloat(soilTemp?.toString() || "0");
  const moistureValue = parseFloat(moisture?.toString() || "0");
  const phValue = parseFloat(phLevel?.toString() || "0");

  const getSoilQuality = () => {
    let score = 0;
    let issues = [];
    let recommendations = [];

    // Soil Temperature evaluation
    if (tempValue >= 18 && tempValue <= 24) {
      score += 33;
    } else if (tempValue >= 15 && tempValue <= 26) {
      score += 22;
      issues.push("Soil temperature slightly outside optimal growing range");
      recommendations.push("Monitor temperature daily and consider shade cloth or heating elements if needed");
    } else {
      score += 11;
      issues.push("Soil temperature needs immediate attention");
      recommendations.push("Adjust soil temperature to 18-24°C for optimal root development");
    }

    // Soil Moisture evaluation
    if (moistureValue >= 40 && moistureValue <= 60) {
      score += 33;
    } else if (moistureValue >= 30 && moistureValue <= 70) {
      score += 22;
      issues.push("Soil moisture level needs adjustment");
      recommendations.push("Maintain moisture between 40-60% for healthy plant growth");
    } else {
      score += 11;
      issues.push("Critical moisture level detected");
      recommendations.push(
        moistureValue < 30
          ? "Irrigate immediately - soil is too dry"
          : "Improve drainage - soil is over-saturated"
      );
    }

    // pH Level evaluation
    if (phValue >= 6.0 && phValue <= 7.0) {
      score += 34;
    } else if (phValue >= 5.5 && phValue <= 7.5) {
      score += 22;
      issues.push("pH level slightly outside optimal range");
      recommendations.push("Adjust pH gradually using lime (raise) or sulfur (lower) to reach 6.0-7.0");
    } else {
      score += 11;
      issues.push("pH level critically imbalanced");
      recommendations.push(
        phValue < 5.5
          ? "Soil too acidic - add agricultural lime to raise pH"
          : "Soil too alkaline - add elemental sulfur or organic matter"
      );
    }

    return { score, issues, recommendations };
  };

  const { score, issues, recommendations } = getSoilQuality();

  const getScoreColor = () => {
    if (score >= 85) return "#27AE60";
    if (score >= 70) return "#F39C12";
    if (score >= 50) return "#E67E22";
    return "#E74C3C";
  };

  const getScoreLabel = () => {
    if (score >= 85) return "Excellent";
    if (score >= 70) return "Good";
    if (score >= 50) return "Fair";
    return "Needs Work";
  };

  const getScoreEmoji = () => {
    if (score >= 85) return "🌟";
    if (score >= 70) return "✅";
    if (score >= 50) return "⚠️";
    return "❌";
  };

  // Save to history when component mounts
  useEffect(() => {
    const saveToHistory = async () => {
      try {
        const existingHistory = await AsyncStorage.getItem("soilHistory");
        const historyArray = existingHistory ? JSON.parse(existingHistory) : [];
        
        const newEntry = {
          id: Date.now().toString(),
          fieldName: fieldName?.toString() || "Unknown Field",
          cropType: cropType?.toString() || "Unknown",
          score: score,
          date: new Date().toISOString(),
          soilTemp: soilTemp?.toString() || "0",
          moisture: moisture?.toString() || "0",
          phLevel: phLevel?.toString() || "0",
          soilType: soilType?.toString() || "Unknown",
        };

        const updatedHistory = [newEntry, ...historyArray];
        await AsyncStorage.setItem("soilHistory", JSON.stringify(updatedHistory));
      } catch (error) {
        console.error("Error saving to history:", error);
      }
    };

    saveToHistory();
  }, [fieldName, cropType, score, soilTemp, moisture, phLevel, soilType]);

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={styles.headerDecoration}>
          <View style={styles.decorativeCircle1} />
          <View style={styles.decorativeCircle2} />
        </View>
        <Text style={styles.headerIcon}>📊</Text>
        <Text style={styles.title}>Analysis Complete</Text>
        <Text style={styles.subtitle}>Soil Quality Assessment</Text>
      </View>

      <View style={styles.fieldCard}>
        <View style={styles.fieldHeader}>
          <Text style={styles.fieldIcon}>🌾</Text>
          <View style={styles.fieldInfo}>
            <Text style={styles.fieldName}>{fieldName || "Unknown Field"}</Text>
            <Text style={styles.fieldDetails}>{cropType} • {soilType}</Text>
          </View>
        </View>
      </View>

      <View style={styles.scoreSection}>
        <View style={[styles.scoreCircle, { borderColor: getScoreColor() }]}>
          <Text style={styles.scoreEmoji}>{getScoreEmoji()}</Text>
          <Text style={[styles.scoreValue, { color: getScoreColor() }]}>{score}</Text>
          <Text style={styles.scoreLabel}>Quality Score</Text>
        </View>
        <Text style={[styles.statusLabel, { color: getScoreColor() }]}>
          {getScoreLabel()}
        </Text>
      </View>

      <View style={styles.metricsCard}>
        <Text style={styles.cardTitle}>Sensor Readings</Text>
        <View style={styles.metricRow}>
          <View style={styles.metricBox}>
            <Text style={styles.metricIcon}>🌡️</Text>
            <Text style={styles.metricLabel}>Temperature</Text>
            <Text style={styles.metricValue}>{soilTemp}°C</Text>
          </View>
          <View style={styles.metricBox}>
            <Text style={styles.metricIcon}>💧</Text>
            <Text style={styles.metricLabel}>Moisture</Text>
            <Text style={styles.metricValue}>{moisture}%</Text>
          </View>
        </View>
        <View style={styles.metricRow}>
          <View style={[styles.metricBox, styles.metricFullWidth]}>
            <Text style={styles.metricIcon}>🧪</Text>
            <Text style={styles.metricLabel}>pH Level</Text>
            <Text style={styles.metricValue}>{phLevel}</Text>
          </View>
        </View>
      </View>

      {issues.length > 0 && (
        <View style={styles.issuesCard}>
          <Text style={styles.issuesTitle}>⚠️ Areas of Concern</Text>
          {issues.map((issue, index) => (
            <View key={index} style={styles.issueItem}>
              <Text style={styles.issueText}>• {issue}</Text>
            </View>
          ))}
        </View>
      )}

      {recommendations.length > 0 && (
        <View style={styles.recommendationsCard}>
          <Text style={styles.recommendationsTitle}>💡 Recommendations</Text>
          {recommendations.map((rec, index) => (
            <View key={index} style={styles.recommendationItem}>
              <Text style={styles.recommendationText}>→ {rec}</Text>
            </View>
          ))}
        </View>
      )}

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => router.push("/(tabs)/home")}
        activeOpacity={0.9}
      >
        <Text style={styles.primaryButtonText}>Back to Home</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => router.push("/evaluation")}
        activeOpacity={0.9}
      >
        <Text style={styles.secondaryButtonText}>Analyze Another Field</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FCFA",
  },
  content: {
    paddingBottom: 30,
  },
  header: {
    backgroundColor: "#0F4C3A",
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    alignItems: "center",
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    position: "relative",
    overflow: "hidden",
  },
  headerDecoration: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  decorativeCircle1: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(126, 217, 87, 0.1)",
    top: -40,
    right: -20,
  },
  decorativeCircle2: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(126, 217, 87, 0.08)",
    bottom: -20,
    left: -15,
  },
  headerIcon: {
    fontSize: 50,
    marginBottom: 10,
    zIndex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 6,
    zIndex: 1,
  },
  subtitle: {
    fontSize: 15,
    color: "#B8D4C7",
    letterSpacing: 0.3,
    zIndex: 1,
  },
  fieldCard: {
    backgroundColor: "#FFFFFF",
    margin: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: "#E8F5F1",
  },
  fieldHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  fieldIcon: {
    fontSize: 35,
    marginRight: 15,
  },
  fieldInfo: {
    flex: 1,
  },
  fieldName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1A4A3E",
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  fieldDetails: {
    fontSize: 14,
    color: "#5A7A6F",
    letterSpacing: 0.2,
  },
  scoreSection: {
    alignItems: "center",
    marginVertical: 25,
  },
  scoreCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 6,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  scoreEmoji: {
    fontSize: 32,
    marginBottom: 5,
  },
  scoreValue: {
    fontSize: 42,
    fontWeight: "800",
  },
  scoreLabel: {
    fontSize: 13,
    color: "#5A7A6F",
    marginTop: 4,
    fontWeight: "500",
  },
  statusLabel: {
    fontSize: 26,
    fontWeight: "700",
    marginTop: 15,
    letterSpacing: 0.5,
  },
  metricsCard: {
    backgroundColor: "#FFFFFF",
    margin: 20,
    marginTop: 10,
    padding: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: "#E8F5F1",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1A4A3E",
    marginBottom: 15,
    letterSpacing: 0.3,
  },
  metricRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  metricBox: {
    backgroundColor: "#F8FCFA",
    borderRadius: 12,
    padding: 15,
    flex: 1,
    marginHorizontal: 5,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E8F5F1",
  },
  metricFullWidth: {
    marginHorizontal: 0,
  },
  metricIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  metricLabel: {
    fontSize: 13,
    color: "#5A7A6F",
    marginBottom: 6,
    fontWeight: "500",
  },
  metricValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1A4A3E",
  },
  issuesCard: {
    backgroundColor: "#FEF5E7",
    margin: 20,
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#F39C12",
  },
  issuesTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#B45309",
    marginBottom: 12,
  },
  issueItem: {
    marginBottom: 8,
  },
  issueText: {
    fontSize: 15,
    color: "#92400E",
    lineHeight: 24,
  },
  recommendationsCard: {
    backgroundColor: "#ECFDF5",
    margin: 20,
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#27AE60",
  },
  recommendationsTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#047857",
    marginBottom: 12,
  },
  recommendationItem: {
    marginBottom: 10,
  },
  recommendationText: {
    fontSize: 15,
    color: "#065F46",
    lineHeight: 24,
  },
  primaryButton: {
    backgroundColor: "#0F4C3A",
    marginHorizontal: 20,
    marginTop: 15,
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 14,
    alignItems: "center",
    shadowColor: "#0F4C3A",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  secondaryButton: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginTop: 15,
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 14,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#0F4C3A",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  secondaryButtonText: {
    color: "#0F4C3A",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});

