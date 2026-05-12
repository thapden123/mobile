// config/supabase.js
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth } from './firebase'; // import firebase auth
import 'react-native-url-polyfill/auto';  

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

// Hàm lấy Firebase token hiện tại
const getFirebaseToken = async () => {
  const user = auth.currentUser;
  if (!user) {
    console.log('No firebase user');
    return null;
  }
  try {
    const token = await user.getIdToken();
    console.log('Token ok:', token.slice(0, 20));
    return token;
  } catch (error) {
    console.error('Lỗi lấy Firebase token:', error);
    return null;
  }
};

// Tạo Supabase client với accessToken function
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
  // QUAN TRỌNG: Dùng accessToken để gửi Firebase token mỗi request
  accessToken: getFirebaseToken,
});