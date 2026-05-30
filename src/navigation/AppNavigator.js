import React, { useEffect, useRef, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase";
import LoginScreen from "../screens/Lgin/LoginScreen";
import MapScreen from "../screens/Map/MapScreen";
import PostScreen from "../screens/Post/PostScreen";
import ListPostScreen from "../screens/ListPost/ListPostScreen";
import ListFootPrintScreen from "../screens/ListFootPrint/ListFootPrintScreen";
import ProfileScreen from "../screens/Profile/ProfileScreen";
import PostDetailScreen from "../screens/PostDetail/PostDetailScreen";
import CheckInScreen from "../screens/Checkin/CheckinScreen";
import AdminPostScreen from "../screens/AdminPost/AdminPostScreen";
import AdminFeedbackScreen from "../screens/AdminFeedback/AdminFeedbackScreen";
import FeedbackScreen from "../screens/Feedback/FeedbackScreen";
import { getMe } from "../api/me";

const Stack = createStackNavigator();

export default function AppNavigator() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState(null);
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
        setIsAdmin(false);
        return;
      }
      try {
        const me = await getMe();
        // Backend trả về trực tiếp giá trị boolean
        if (isActive) setIsAdmin(!!me);
      } catch (err) {
        if (isActive) setIsAdmin(false);
      }
    };
    loadProfile();
    return () => { isActive = false; };
  }, [user]);

  useEffect(() => {
    if (!navReady || !user) return;
    const current = navigationRef.current?.getCurrentRoute()?.name;
    if (current === "Login") {
      navigationRef.current?.reset({ index: 0, routes: [{ name: "Map" }] });
    }
  }, [navReady, user]);

  if (loading) return null;

  return (
    <NavigationContainer ref={navigationRef} onReady={() => setNavReady(true)}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Map">
          {(props) => (
            <MapScreen {...props} user={user} isAdmin={isAdmin} />
          )}
        </Stack.Screen>

        <Stack.Screen name="PostDetail">
          {(props) => <PostDetailScreen {...props} user={user} isAdmin={isAdmin} />}
        </Stack.Screen>

        <Stack.Screen name="CheckIn">
          {(props) => <CheckInScreen {...props} user={user} />}
        </Stack.Screen>

        <Stack.Screen name="Feedback">
          {(props) => <FeedbackScreen {...props} />}
        </Stack.Screen>

        <Stack.Screen name="Post">
          {(props) => (
            <PostScreen {...props} user={user} />
          )}
        </Stack.Screen>

        <Stack.Screen name="Profile">
          {(props) => (
            <ProfileScreen {...props} user={user} isAdmin={isAdmin} />
          )}
        </Stack.Screen>

        {/* Màn hình dành riêng cho Admin */}
        {isAdmin && (
          <>
            <Stack.Screen name="AdminPost" component={AdminPostScreen} />
            <Stack.Screen name="AdminFeedback" component={AdminFeedbackScreen} />
          </>
        )}

        <Stack.Screen name="ListPost" component={ListPostScreen} />
        <Stack.Screen name="ListFootPrint" component={ListFootPrintScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
