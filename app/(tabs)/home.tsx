import { Text, View, TouchableOpacity, StyleSheet, Dimensions, ScrollView } from "react-native";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

export default function HomePage() {
  const router = useRouter();

  const features = [
    { icon: "💧", title: "Soil Moisture", description: "Monitor water content levels in soil" },
    { icon: "🌡️", title: "Temperature", description: "Track soil temperature in real-time" },
    { icon: "💨", title: "Humidity", description: "Measure atmospheric moisture levels" },
    { icon: "🌍", title: "Soil Type", description: "Identify and analyze soil composition" },
    { icon: "🌱", title: "NPK Value", description: "Check nitrogen, phosphorus, and potassium levels" },
    { icon: "🔬", title: "PH Value", description: "Test soil acidity and alkalinity" },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.appIcon}>🌱</Text>
          <View style={styles.headerTextContainer}>
            <Text style={styles.appName}>SoilSense Pro</Text>
            <Text style={styles.tagline}>Smart Soil Management</Text>
          </View>
        </View>
        <View style={styles.headerDecoration}>
          <View style={styles.decorativeCircle1} />
          <View style={styles.decorativeCircle2} />
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.introSection}>
          <Text style={styles.welcomeTitle}>Welcome Back!</Text>
          <Text style={styles.welcomeDescription}>
            Monitor and optimize your soil conditions with advanced IoT sensors
            and data analytics. Get real-time insights for better crop management.
          </Text>
        </View>

        <View style={styles.featuresContainer}>
          <Text style={styles.featuresTitle}>Key Features</Text>
          <View style={styles.featuresGrid}>
            {features.map((feature, index) => (
              <TouchableOpacity
                key={index}
                style={styles.featureCard}
                activeOpacity={0.8}
              >
                <Text style={styles.featureIcon}>{feature.icon}</Text>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push("/evaluation")}
          activeOpacity={0.9}
        >
          
          <Text style={styles.primaryButtonText}>Connect Device</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push("/evaluation")}
          activeOpacity={0.9}
        >
          
          <Text style={styles.primaryButtonText}>Start Soil Analysis</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FCFA",
  },
  header: {
    backgroundColor: "#0F4C3A",
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    position: "relative",
    overflow: "hidden",
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    zIndex: 1,
  },
  appIcon: {
    fontSize: 50,
    marginRight: 15,
  },
  headerTextContainer: {
    flex: 1,
  },
  appName: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },
  tagline: {
    fontSize: 14,
    color: "#B8D4C7",
    marginTop: 4,
    letterSpacing: 0.3,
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
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "rgba(126, 217, 87, 0.1)",
    top: -50,
    right: -30,
  },
  decorativeCircle2: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(126, 217, 87, 0.08)",
    bottom: -30,
    left: -20,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 30,
  },
  introSection: {
    marginTop: 20,
    marginBottom: 25,
  },
  welcomeTitle: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1A4A3E",
    marginBottom: 12,
  },
  welcomeDescription: {
    fontSize: 15,
    color: "#5A7A6F",
    lineHeight: 24,
    letterSpacing: 0.2,
  },
  featuresContainer: {
    marginBottom: 25,
  },
  featuresTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1A4A3E",
    marginBottom: 15,
  },
  featuresGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginHorizontal: -6,
  },
  featureCard: {
    width: (width - 52) / 2,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    marginHorizontal: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#E8F5F1",
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1A4A3E",
    marginBottom: 6,
  },
  featureDescription: {
    fontSize: 12,
    color: "#5A7A6F",
    lineHeight: 18,
  },
  primaryButton: {
    backgroundColor: "#0F4C3A",
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: "center",
    shadowColor: "#0F4C3A",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
    flexDirection: "column",
    gap:10,
    marginTop:20,
    justifyContent:"center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});

