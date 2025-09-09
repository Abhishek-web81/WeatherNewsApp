// src/screens/HomeScreen.tsx
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from "react-native";
import * as Location from "expo-location";

import { getWeather } from "../services/wheatherservice";
import { getHeadlines } from "../services/newsservice";
import { filterNewsByWeather } from "../utils/filternews";
import NewsCard from "../components/newscard";
import { useSettings } from "../context/settingcontext";

export default function HomeScreen() {
  const { unit, category } = useSettings();
  const [weather, setWeather] = useState<any>(null);
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        // ✅ Ask for location permission
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          console.warn("Permission denied, using default location");
          await fetchDataWithFallback(unit, category);
          return;
        }

        try {
          // ✅ Try getting actual location
          const location = await Location.getCurrentPositionAsync({});
          const w = await getWeather(
            location.coords.latitude,
            location.coords.longitude,
            unit
          );
          setWeather(w);

          const n = await getHeadlines(category);
          const filtered = filterNewsByWeather("cool", n.articles);
          setArticles(filtered);
        } catch (err) {
          console.warn("GPS unavailable, using fallback location");
          await fetchDataWithFallback(unit, category);
        }
      } catch (error) {
        console.error("HomeScreen error:", error);
        await fetchDataWithFallback(unit, category);
      } finally {
        setLoading(false);
      }
    })();
  }, [unit, category]);

  // ✅ Helper: Use default location if GPS fails
  const fetchDataWithFallback = async (unit: "metric" | "imperial", category: string) => {
    const fallbackLat = 28.6139; // New Delhi
    const fallbackLon = 77.2090;

    const w = await getWeather(fallbackLat, fallbackLon, unit);
    setWeather(w);

    const n = await getHeadlines(category);
    const filtered = filterNewsByWeather("cool", n.articles);
    setArticles(filtered);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {weather && (
        <Text style={styles.weatherText}>
          🌤 {weather.name}: {weather.main.temp}°{unit === "metric" ? "C" : "F"}
        </Text>
      )}

      <FlatList
        data={articles}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <NewsCard article={item} />}
        ListEmptyComponent={<Text style={styles.empty}>No articles found</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: "#fff",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  weatherText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },
  empty: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    color: "gray",
  },
});


