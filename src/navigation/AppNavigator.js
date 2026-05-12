import React, { useEffect, useRef, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';

import LoginScreen from '../screens/login/LoginScreen';
import MapScreen from '../screens/map/MapScreen';
import FeedScreen from '../screens/feed/FeedScreen';
import PostScreen from '../screens/post/PostScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigationRef = useRef(null);
  const [navReady, setNavReady] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    let isActive = true;
    const loadProfile = async () => {
      if (!user) {
        setUserProfile(null);
        return;
      }
      const usersCollection = process.env.EXPO_PUBLIC_FIRESTORE_USERS || 'users';
      let phone = '';
      try {
        const snap = await getDoc(doc(db, usersCollection, user.uid));
        phone = snap.exists() ? snap.data().phone || '' : '';
      } catch {
        phone = '';
      }
      if (isActive) setUserProfile({ phone });
    };
    loadProfile();
    return () => {
      isActive = false;
    };
  }, [user]);

  useEffect(() => {
    if (!navReady || !user) return;
    const current = navigationRef.current?.getCurrentRoute()?.name;
    if (current === 'Login') {
      navigationRef.current?.reset({
        index: 0,
        routes: [{ name: 'Map' }],
      });
    }
  }, [navReady, user]);

  if (loading) return null;

  return (
    <NavigationContainer ref={navigationRef} onReady={() => setNavReady(true)}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Map">
          {(props) => (
            <MapScreen {...props} user={user} userProfile={userProfile} />
          )}
        </Stack.Screen>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Feed">
          {(props) => (
            <FeedScreen {...props} user={user} userProfile={userProfile} />
          )}
        </Stack.Screen>
        <Stack.Screen name="Post">
          {(props) => (
            <PostScreen {...props} user={user} userProfile={userProfile} />
          )}
        </Stack.Screen>
        <Stack.Screen name="Profile">
          {(props) => (
            <ProfileScreen {...props} user={user} userProfile={userProfile} />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}