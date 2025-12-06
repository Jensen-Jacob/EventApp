import React, { useState, useEffect } from 'react';
import { View, FlatList, Text, TouchableOpacity, StyleSheet, Image, Button, Alert } from 'react-native';
import { collection, onSnapshot, getDocs, writeBatch } from 'firebase/firestore';
import { auth, db } from '../config/firebaseConfig';
import { Ionicons } from '@expo/vector-icons';

export default function FavoritesScreen({ navigation }) {
  const [favs, setFavs] = useState([]);
  const userId = auth.currentUser?.uid;

  useEffect(() => {
    if (!userId) return;
    const subColRef = collection(db, 'users', userId, 'favorites');
    const unsubscribe = onSnapshot(subColRef, (snap) => {
      setFavs(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return unsubscribe;
  }, [userId]);

  const clearAll = async () => {
    if (favs.length === 0) return;
    
    Alert.alert("Confirm", "Remove all events from favorites?", [
      { text: "Cancel" },
      { text: "Clear All", style: 'destructive', onPress: async () => {
        const subColRef = collection(db, 'users', userId, 'favorites');
        const snap = await getDocs(subColRef);
        const batch = writeBatch(db);
        snap.forEach(d => batch.delete(d.ref));
        await batch.commit();
      }}
    ]);
  };

  // Date Formatter for firestore
  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const dateObj = timestamp.seconds 
      ? new Date(timestamp.seconds * 1000) 
      : new Date(timestamp);
    
    return `${dateObj.toDateString()} • ${dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  };

  if (favs.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="heart-dislike-outline" size={64} color="#ccc" />
        <Text style={styles.emptyText}>No favorites yet.</Text>
        <Text style={styles.subText}>Go to the Events tab to find some!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={favs}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 80 }}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            onPress={() => navigation.navigate('EventDetail', { eventId: item.id })}
          >
            <Image 
              source={{ uri: item.imageUrl || 'https://via.placeholder.com/150' }} 
              style={styles.cardImage} 
            />
            
            <View style={styles.textContainer}>
              <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
              <Text style={styles.date}>{formatDate(item.date)}</Text>
              <Text style={styles.location}>📍 {item.location}</Text>
            </View>
          </TouchableOpacity>
        )}
      />

      <View style={styles.footer}>
        <Button title="Clear All Favorites" onPress={clearAll} color="red" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#f4f4f4' },
  
  card: { 
    flexDirection: 'row', 
    backgroundColor: 'white', 
    marginBottom: 10, 
    borderRadius: 10, 
    overflow: 'hidden',
    elevation: 3, 
    shadowColor: '#000', 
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
    justifyContent: 'center'
  },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  date: { color: '#007AFF', fontWeight: '600', fontSize: 12, marginBottom: 2 },
  location: { color: '#666', fontSize: 12 },

  // Empty State Styles
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 20, fontWeight: 'bold', color: '#555', marginTop: 10 },
  subText: { fontSize: 14, color: '#888', marginTop: 5 },

  // Footer Button Style
  footer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  }
});