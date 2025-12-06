import React, { useState, useEffect, useLayoutEffect } from "react";
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Button,
  Alert,
} from "react-native";
import { collection, onSnapshot } from "firebase/firestore";
import { auth, db } from "../config/firebaseConfig";
import { Ionicons } from "@expo/vector-icons";

export default function EventListScreen({ navigation }) {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "events"), (snapshot) => {
      const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setEvents(list);
    });
    return unsubscribe;
  }, []);

  // Firestore Timestamp Formatter
  const formatDate = (timestamp) => {
    if (!timestamp) return "";
    const dateObj = timestamp.seconds
      ? new Date(timestamp.seconds * 1000)
      : new Date(timestamp);

    // Returns: "Mon Dec 25 2025 • 8:30 PM"
    return `${dateObj.toDateString()} • ${dateObj.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })}`;
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("EventDetail", { eventId: item.id })
            }
          >
            <Image
              source={{
                uri: item.imageUrl || "https://via.placeholder.com/150",
              }}
              style={styles.cardImage}
            />

            <View style={styles.textContainer}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.date}>{formatDate(item.date)}</Text>
              <Text style={styles.location}>📍 {item.location}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  card: {
    flexDirection: "row",
    backgroundColor: "white",
    marginBottom: 10,
    borderRadius: 10,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardImage: {
    width: 100,
    height: 100,
  },
  textContainer: {
    padding: 10,
    flex: 1,
    justifyContent: "center",
  },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 4 },
  date: { color: "#007AFF", fontWeight: "600", marginBottom: 2 },
  location: { color: "#666", fontSize: 12 },
});
