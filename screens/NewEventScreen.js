import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet, Text, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { collection, addDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebaseConfig';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function NewEventScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  
  const [date, setDate] = useState(new Date()); 
  const [mode, setMode] = useState('date'); 
  const [show, setShow] = useState(false);

  const handleCreate = async () => {
    if (!title || !description || !location || !imageUrl) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }

    try {
      await addDoc(collection(db, 'events'), {
        title,
        description,
        location,
        imageUrl,
        date: date, 
        userId: auth.currentUser.uid
      });
      
      Alert.alert("Success", "Event Created!");
      navigation.navigate('Events');
      
      setTitle('');
      setDescription('');
      setLocation('');
      setImageUrl('');
      setDate(new Date());
      
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const showMode = (currentMode) => {
    setShow(true);
    setMode(currentMode);
  };

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShow(Platform.OS === 'ios');
    setDate(currentDate);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Create New Event</Text>

      <Text style={styles.label}>Event Title</Text>
      <TextInput placeholder="e.g. Christmas Party" value={title} onChangeText={setTitle} style={styles.input}/>

      <Text style={styles.label}>Description</Text>
      <TextInput placeholder="Details..." value={description} onChangeText={setDescription} style={styles.input} multiline/>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        
        <View style={{ flex: 1, marginRight: 10 }}>
          <Text style={styles.label}>Date</Text>
          <TouchableOpacity onPress={() => showMode('date')} style={styles.dateTimeInput}>
            <Text style={styles.dateText}>{date.toLocaleDateString()}</Text>
            <Ionicons name="calendar" size={20} color="#666" />
          </TouchableOpacity>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.label}>Time</Text>
          <TouchableOpacity onPress={() => showMode('time')} style={styles.dateTimeInput}>
            <Text style={styles.dateText}>
              {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
            <Ionicons name="time" size={20} color="#666" />
          </TouchableOpacity>
        </View>
      </View>

      {show && (
        <DateTimePicker
          testID="dateTimePicker"
          value={date}
          mode={mode}
          is24Hour={false}
          display="default"
          onChange={onChange}
        />
      )}

      {show && Platform.OS === 'ios' && (
        <Button title="Confirm Selection" onPress={() => setShow(false)} />
      )}

      <Text style={styles.label}>Location</Text>
      <TextInput placeholder="e.g. Downtown" value={location} onChangeText={setLocation} style={styles.input}/>

      <Text style={styles.label}>Image URL</Text>
      <TextInput placeholder="Paste image link..." value={imageUrl} onChangeText={setImageUrl} style={styles.input} autoCapitalize="none"/>

      <View style={{ marginTop: 20 }}>
        <Button title="Create Event" onPress={handleCreate} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 5, color: '#333' },
  input: { 
    borderWidth: 1, borderColor: '#ccc', borderRadius: 8, 
    padding: 12, fontSize: 16, marginBottom: 15, backgroundColor: '#fafafa'
  },
  dateTimeInput: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderWidth: 1, borderColor: '#ccc', borderRadius: 8, 
    padding: 12, marginBottom: 15, backgroundColor: '#fafafa'
  },
  dateText: { fontSize: 16, color: '#000' }
});