import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, Button } from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './config/firebaseConfig';
import { Ionicons } from '@expo/vector-icons';

import LoginScreen from './screens/LoginScreen';
import EventListScreen from './screens/EventListScreen';
import EventDetailScreen from './screens/EventDetailScreen';
import NewEventScreen from './screens/NewEventScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import ProfileScreen from './screens/ProfileScreen'; 

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const UserHeader = () => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity 
      onPress={() => navigation.navigate('Profile')} 
      style={{ marginRight: 15 }}
    >
      <Ionicons name="person-circle" size={32} color="#007AFF" />
    </TouchableOpacity>
  );
};

function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerRight: () => <UserHeader />, 
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Events') iconName = 'list';
          else if (route.name === 'Add Event') iconName = 'add-circle';
          else if (route.name === 'Favorites') iconName = 'heart';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Events" component={EventListScreen} />
      <Tab.Screen name="Add Event" component={NewEventScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {user ? (
          <>
            <Stack.Screen 
              name="Home" 
              component={MainTabNavigator} 
              options={{ headerShown: false }} 
            />

            <Stack.Screen 
              name="EventDetail" 
              component={EventDetailScreen} 
              options={{ 
                title: 'Event Details',
                headerRight: () => <UserHeader /> 
              }}
            />
            
            <Stack.Screen name="Profile" component={ProfileScreen} />
          </>
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}