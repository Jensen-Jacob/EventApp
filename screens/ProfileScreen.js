import React from "react";
import { View, Text, Button, StyleSheet, Alert } from "react-native";
import { auth, db } from "../config/firebaseConfig";
import { collection, addDoc } from "firebase/firestore";

export default function ProfileScreen() {
  const user = auth.currentUser;

  const seedData = async () => {
    const dummyEvents = [
      {
        title: "Holiday Dance Party",
        description: "Dance celebration downtown with food and music.",
        date: new Date("2025-12-25T20:00:00"),
        location: "Downtown Hall",
        imageUrl:
          "https://images.stockcake.com/public/8/e/a/8ea25811-67ed-4ab5-9c40-4f45870b8f5e_large/vibrant-dance-party-stockcake.jpg",
        userId: user.uid,
      },
      {
        title: "Tech Innovators Summit",
        description: "Annual developer meetup and workshops.",
        date: new Date("2025-11-15T09:00:00"),
        location: "Convention Center",
        imageUrl:
          "https://images.unsplash.com/photo-1544531586-fde5298cdd40?w=800&q=80",
        userId: user.uid,
      },
      {
        title: "Live Jazz Night",
        description: "Smooth jazz, saxophone, and drinks.",
        date: new Date("2025-10-10T19:30:00"),
        location: "The Blue Note",
        imageUrl:
          "https://beaumondetraveler.com/wp-content/uploads/2023/05/Photo%C2%A9EllieKurttz_The-Lost-Estate_THE-GREATEST-NIGHT-OF-THE-JAZZ-AGE_279-scaled.jpg",
        userId: user.uid,
      },
      {
        title: "Abstract Art Workshop",
        description: "Learn to paint. All materials provided.",
        date: new Date("2025-12-05T14:00:00"),
        location: "Creative Studio B",
        imageUrl:
          "https://obby.co.uk/blog/content/images/2023/12/pexels-cottonbro-studio-7898475.jpg",
        userId: user.uid,
      },
      {
        title: "Winter Food Truck Fest",
        description: "Best street food in the city. Heated patios!",
        date: new Date("2025-12-18T12:00:00"),
        location: "Central Park",
        imageUrl:
          "https://www.freep.com/gcdn/-mm-/e4ea51d015a335762daddb9db30fe70793e64fc6/c=79-0-1316-930/local/-/media/2017/11/30/DetroitFreeP/DetroitFreePress/636476331883455975-Downtown-Street-Eats---winter-food-trucks---2-Courtesy-of-Downtown-Detroit-Partnership.jpg",
        userId: user.uid,
      },
      {
        title: "Sunrise Yoga",
        description: "Start your morning with a refreshing session.",
        date: new Date("2026-01-05T06:30:00"),
        location: "Lakeshore Pier",
        imageUrl:
          "https://www.yogapedia.com/wp-content/uploads/2023/11/istock-825005442.jpg",
        userId: user.uid,
      },
      {
        title: "E-Sports Showdown",
        description: "Competitive gaming tournament. Cash prizes.",
        date: new Date("2025-12-22T17:00:00"),
        location: "The Tech Hub",
        imageUrl:
          "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80",
        userId: user.uid,
      },
      {
        title: "Charity 5K Run",
        description: "Run for a cause! Medals for finishers.",
        date: new Date("2026-02-14T08:00:00"),
        location: "Springbank Park",
        imageUrl:
          "https://media.tzuchi.us/wp-content/uploads/2019/07/09162750/unsplashrun-1024x683.jpg",
        userId: user.uid,
      },
      {
        title: "Stand-up Comedy",
        description: "Lineup of local comedians. 19+ event.",
        date: new Date("2025-12-28T21:00:00"),
        location: "Yuk Yuk's",
        imageUrl:
          "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=800&q=80",
        userId: user.uid,
      },
      {
        title: "Vintage Car Show",
        description: "Admire classic cars from the 60s and 70s.",
        date: new Date("2026-03-20T11:00:00"),
        location: "Fairgrounds",
        imageUrl:
          "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80",
        userId: user.uid,
      },
    ];

    Alert.alert("Confirm", "Add 10 dummy events to database?", [
      { text: "Cancel" },
      {
        text: "Add Data",
        onPress: async () => {
          try {
            for (const event of dummyEvents) {
              await addDoc(collection(db, "events"), event);
            }
            Alert.alert(
              "Success",
              "10 Events added! Pull down on the Events list to refresh."
            );
          } catch (e) {
            Alert.alert("Error", e.message);
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Logged in as:</Text>
      <Text style={styles.email}>{user?.email}</Text>

      <View style={styles.spacer} />

      <Button
        title="Populate Seed Data (Dev)"
        onPress={seedData}
        color="orange"
      />

      <View style={styles.spacer} />

      <Button title="Log Out" onPress={() => auth.signOut()} color="red" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  label: { fontSize: 18, color: "#666", marginBottom: 5 },
  email: { fontSize: 22, fontWeight: "bold", marginBottom: 40 },
  spacer: { height: 20 },
});
