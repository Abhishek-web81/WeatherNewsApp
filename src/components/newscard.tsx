import React from "react";
import { View, Text, StyleSheet, Linking, TouchableOpacity } from "react-native";

export default function NewsCard({ article }: { article: any }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => article.url && Linking.openURL(article.url)}
    >
      <Text style={styles.title}>{article.title}</Text>
      <Text style={styles.desc}>{article.description}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    marginVertical: 8,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    elevation: 2,
  },
  title: { fontWeight: "bold", fontSize: 16, marginBottom: 4 },
  desc: { color: "#555" },
});
