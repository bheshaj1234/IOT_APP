import { useState } from "react";
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

export default function EvaluationPage() {
  const router = useRouter();
  const [fieldName, setFieldName] = useState("");
  const [soilTemp, setSoilTemp] = useState("");
  const [moisture, setMoisture] = useState("");
  const [humidity, setHumidity] = useState("");
  const [phLevel, setPhLevel] = useState("");
  const [nitrogen, setNitrogen] = useState("");
  const [phosphorus, setPhosphorus] = useState("");
  const [potassium, setPotassium] = useState("");

  const handleEvaluate = () => {
    const data = {
      fieldName,
      soilTemp,
      moisture,
      phLevel,
      nitrogen,
      phosphorus,
      potassium,
      humidity,
    };
    router.push({
      pathname: "/results",
      params: data,
    });
  };

  const isFormValid = () => {
    return (
      fieldName.trim() !== "" &&
      soilTemp.trim() !== "" &&
      moisture.trim() !== "" &&
      humidity.trim() !== "" &&
      phLevel.trim() !== "" &&
      nitrogen.trim() !== "" &&
      phosphorus.trim() !== "" &&
      potassium.trim() !== "" 
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerDecoration}>
            <View style={styles.decorativeCircle1} />
            <View style={styles.decorativeCircle2} />
          </View>
          <Text style={styles.headerIcon}>🔬</Text>
          <Text style={styles.title}>Soil Analysis</Text>
          <Text style={styles.subtitle}>Enter your soil sensor data</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              💡 Tip: Enter accurate sensor readings for the best analysis results
            </Text>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Text style={styles.inputIcon}>🏞️</Text>
              <Text style={styles.label}>Field Name</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="e.g., North Field A, Greenhouse #3"
              placeholderTextColor="#9CA3AF"
              value={fieldName}
              onChangeText={setFieldName}
            />
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Text style={styles.inputIcon}>🌡️</Text>
              <Text style={styles.label}>Soil Temperature (°C)</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="e.g., 22.5"
              placeholderTextColor="#9CA3AF"
              value={soilTemp}
              onChangeText={setSoilTemp}
              keyboardType="numeric"
            />
            <Text style={styles.helperText}>Optimal range: 18-24°C</Text>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Text style={styles.inputIcon}>💧</Text>
              <Text style={styles.label}>Soil Moisture (%)</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="e.g., 45"
              placeholderTextColor="#9CA3AF"
              value={moisture}
              onChangeText={setMoisture}
              keyboardType="numeric"
            />
            <Text style={styles.helperText}>Optimal range: 40-60%</Text>
          </View>
          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Text style={styles.inputIcon}>💨</Text>
              <Text style={styles.label}>Humidity (%)</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="e.g., 65"
              placeholderTextColor="#9CA3AF"
              value={humidity}
              onChangeText={setHumidity}
              keyboardType="numeric"
            />
            <Text style={styles.helperText}>Optimal range: 40-70%</Text>
          </View>
          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Text style={styles.inputIcon}>🧪</Text>
              <Text style={styles.label}>pH Level</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="e.g., 6.5"
              placeholderTextColor="#9CA3AF"
              value={phLevel}
              onChangeText={setPhLevel}
              keyboardType="decimal-pad"
            />
            <Text style={styles.helperText}>Optimal range: 6.0-7.0</Text>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Text style={styles.inputIcon}>🌱</Text>
              <Text style={styles.label}>Nitrogen (N)</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="e.g., 25"
              placeholderTextColor="#9CA3AF"
              value={nitrogen}
              onChangeText={setNitrogen}
              keyboardType="numeric"
            />
            <Text style={styles.helperText}>Measured in mg/kg</Text>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Text style={styles.inputIcon}>⚗️</Text>
              <Text style={styles.label}>Phosphorus (P)</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="e.g., 15"
              placeholderTextColor="#9CA3AF"
              value={phosphorus}
              onChangeText={setPhosphorus}
              keyboardType="numeric"
            />
            <Text style={styles.helperText}>Measured in mg/kg</Text>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Text style={styles.inputIcon}>🔋</Text>
              <Text style={styles.label}>Potassium (K)</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="e.g., 120"
              placeholderTextColor="#9CA3AF"
              value={potassium}
              onChangeText={setPotassium}
              keyboardType="numeric"
            />
            <Text style={styles.helperText}>Measured in mg/kg</Text>
          </View>

          <TouchableOpacity
            style={[styles.button, !isFormValid() && styles.buttonDisabled]}
            onPress={handleEvaluate}
            disabled={!isFormValid()}
            activeOpacity={0.9}
          >
            <Text style={styles.buttonText}>Analyze Soil Quality</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FCFA",
  },
  scrollContent: {
    flexGrow: 1,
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
    fontSize: 30,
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
  form: {
    padding: 25,
    paddingTop: 30,
  },
  infoBox: {
    backgroundColor: "#E8F5F1",
    borderRadius: 12,
    padding: 15,
    marginBottom: 25,
    borderLeftWidth: 4,
    borderLeftColor: "#0F4C3A",
  },
  infoText: {
    fontSize: 14,
    color: "#1A4A3E",
    lineHeight: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  labelContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  inputIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A4A3E",
    letterSpacing: 0.2,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#D1E7DD",
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 15,
    fontSize: 16,
    color: "#1A4A3E",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  helperText: {
    fontSize: 12,
    color: "#5A7A6F",
    marginTop: 6,
    fontStyle: "italic",
  },
  button: {
    backgroundColor: "#0F4C3A",
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 15,
    shadowColor: "#0F4C3A",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  buttonDisabled: {
    backgroundColor: "#9CA3AF",
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});

