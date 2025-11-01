import { useState, useCallback } from "react";
import {
  Text,
  View,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { width } = Dimensions.get("window");

interface HistoryItem {
  id: string;
  fieldName: string;
  cropType: string;
  score: number;
  date: string;
  soilTemp: string;
  moisture: string;
  phLevel: string;
  soilType: string;
}

export default function HistoryPage() {
  const router = useRouter();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const loadHistory = async () => {
        try {
          const storedHistory = await AsyncStorage.getItem("soilHistory");
          if (storedHistory) {
            setHistory(JSON.parse(storedHistory));
          }
        } catch (error) {
          console.error("Error loading history:", error);
        } finally {
          setLoading(false);
        }
      };
      
      loadHistory();
    }, [])
  );

  const getScoreColor = (score: number) => {
    if (score >= 85) return "#27AE60";
    if (score >= 70) return "#F39C12";
    if (score >= 50) return "#E67E22";
    return "#E74C3C";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 85) return "Excellent";
    if (score >= 70) return "Good";
    if (score >= 50) return "Fair";
    return "Poor";
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleItemPress = (item: HistoryItem) => {
    router.push({
      pathname: "/history-result",
      params: {
        fieldName: item.fieldName,
        soilTemp: item.soilTemp,
        moisture: item.moisture,
        phLevel: item.phLevel,
        soilType: item.soilType,
        cropType: item.cropType,
      },
    });
  };

  const renderHistoryItem = ({ item }: { item: HistoryItem }) => (
    <TouchableOpacity
      style={styles.historyCard}
      onPress={() => handleItemPress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.historyCardHeader}>
        <View style={styles.historyCardInfo}>
          <Text style={styles.historyFieldName}>{item.fieldName}</Text>
          <Text style={styles.historyCropType}>{item.cropType}</Text>
        </View>
        <View
          style={[
            styles.scoreBadge,
            { backgroundColor: getScoreColor(item.score) },
          ]}
        >
          <Text style={styles.scoreText}>{item.score}</Text>
        </View>
      </View>
      <View style={styles.historyMetrics}>
        <View style={styles.metricTag}>
          <Text style={styles.metricEmoji}>🌡️</Text>
          <Text style={styles.metricValue}>{item.soilTemp}°C</Text>
        </View>
        <View style={styles.metricTag}>
          <Text style={styles.metricEmoji}>💧</Text>
          <Text style={styles.metricValue}>{item.moisture}%</Text>
        </View>
        <View style={styles.metricTag}>
          <Text style={styles.metricEmoji}>🧪</Text>
          <Text style={styles.metricValue}>pH {item.phLevel}</Text>
        </View>
      </View>
      <Text style={styles.historyDate}>{formatDate(item.date)}</Text>
    </TouchableOpacity>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📋</Text>
      <Text style={styles.emptyTitle}>No History Yet</Text>
      <Text style={styles.emptyText}>
        Your soil analysis history will appear here
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerDecoration}>
          <View style={styles.decorativeCircle1} />
          <View style={styles.decorativeCircle2} />
        </View>
        <Text style={styles.headerIcon}>📜</Text>
        <Text style={styles.title}>Analysis History</Text>
        <Text style={styles.subtitle}>View past soil evaluations</Text>
      </View>

      <View style={styles.content}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading...</Text>
          </View>
        ) : history.length === 0 ? (
          renderEmpty()
        ) : (
          <FlatList
            data={history}
            renderItem={renderHistoryItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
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
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    alignItems: "center",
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
  content: {
    flex: 1,
    paddingTop: 20,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  historyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#E8F5F1",
  },
  historyCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  historyCardInfo: {
    flex: 1,
  },
  historyFieldName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1A4A3E",
    marginBottom: 4,
  },
  historyCropType: {
    fontSize: 14,
    color: "#5A7A6F",
    fontWeight: "500",
  },
  scoreBadge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  scoreText: {
    fontSize: 20,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  historyMetrics: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 12,
  },
  metricTag: {
    backgroundColor: "#F8FCFA",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  metricEmoji: {
    fontSize: 16,
    marginRight: 6,
  },
  metricValue: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1A4A3E",
  },
  historyDate: {
    fontSize: 12,
    color: "#9CA3AF",
    fontStyle: "italic",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1A4A3E",
    marginBottom: 12,
    textAlign: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#5A7A6F",
    textAlign: "center",
    lineHeight: 24,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    fontSize: 16,
    color: "#5A7A6F",
    fontWeight: "500",
  },
});

