import React, { useState, useEffect } from 'react';
import { View, Text, Button, Alert, StyleSheet, Image, ScrollView } from 'react-native';
import { doc, getDoc, deleteDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebaseConfig';

export default function EventDetailScreen({ route, navigation }) {
  const { eventId } = route.params;
  const [event, setEvent] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  const userId = auth.currentUser?.uid;

  useEffect(() => {
    getDoc(doc(db, 'events', eventId)).then(s => {
      if(s.exists()) {
        setEvent(s.data());
      } else {
        Alert.alert("Error", "This event no longer exists.");
        navigation.goBack();
      }
    });

    if (userId) {
      const favRef = doc(db, 'users', userId, 'favorites', eventId);
      getDoc(favRef).then(docSnap => {
        if (docSnap.exists()) setIsFavorite(true);
      });
    }
  }, [eventId, userId]);

  const handleDelete = () => {
    Alert.alert("Confirm", "Delete this event? This cannot be undone.", [
      { text: "Cancel" },
      { text: "Delete", style: 'destructive', onPress: async () => {
          try {
            // Performing deletios from events and favorites(if necessary)
            await deleteDoc(doc(db, 'events', eventId));
            
            if (userId) {
               await deleteDoc(doc(db, 'users', userId, 'favorites', eventId));
            }

            Alert.alert("Success", "Event deleted successfully.");
            navigation.goBack();
          } catch (error) {
            Alert.alert("Error", "Could not delete event: " + error.message);
          }
      }}
    ]);
  };

  const toggleFavorite = async () => {
    const favRef = doc(db, 'users', userId, 'favorites', eventId);
    if (isFavorite) {
      await deleteDoc(favRef);
      setIsFavorite(false);
      Alert.alert("Removed", "Removed from favorites");
    } else {
      await setDoc(favRef, event); 
      setIsFavorite(true);
      Alert.alert("Added", "Added to favorites!");
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const dateObj = timestamp.seconds 
      ? new Date(timestamp.seconds * 1000) 
      : new Date(timestamp);

    return `${dateObj.toDateString()} @ ${dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  };

  if (!event) return <Text style={{padding:20}}>Loading...</Text>;

  return (
    <ScrollView style={styles.container}>
      <Image 
        source={{ uri: event.imageUrl || 'https://via.placeholder.com/300' }} 
        style={styles.bannerImage} 
      />

      <View style={styles.content}>
        <Text style={styles.title}>{event.title}</Text>
        
        <View style={styles.row}>
           <Text style={styles.date}>📅 {formatDate(event.date)}</Text>
           <Text style={styles.location}>📍 {event.location}</Text>
        </View>

        <Text style={styles.sectionTitle}>About this Event</Text>
        <Text style={styles.desc}>{event.description}</Text>
        
        <View style={styles.btnRow}>
          <Button 
            title={isFavorite ? "♥ Favorited" : "♡ Add to Favorites"} 
            onPress={toggleFavorite} 
            color={isFavorite ? "#d9534f" : "#0275d8"} 
          />
          <View style={{height: 15}}/>
          
          {/* Shows delete if user is owner the event */}
          {auth.currentUser?.uid === event.userId && (
             <Button title="Delete Event" onPress={handleDelete} color="gray" />
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  bannerImage: { width: '100%', height: 250 },
  content: { padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  date: { fontSize: 16, color: '#007AFF', fontWeight: 'bold' },
  location: { fontSize: 16, color: '#555' },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 5 },
  desc: { fontSize: 16, lineHeight: 24, color: '#333', marginBottom: 30 },
  btnRow: { marginTop: 10 }
});