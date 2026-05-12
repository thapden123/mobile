import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import PhoneModal from '../../components/phonemodal/PhoneModal';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../config/firebase';
import styles from './FeedScreen.styles';

export default function FeedScreen({ user, userProfile }) {
  const [phone, setPhone] = useState('');
  const [showPhoneModal, setShowPhoneModal] = useState(false);

  useEffect(() => {
    setPhone(userProfile?.phone || '');
  }, [userProfile?.phone]);

  const handlePost = () => {
    if (!phone) {
      setShowPhoneModal(true);
      return;
    }
    // TODO: navigate to PostScreen
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Feed Screen</Text>

      <TouchableOpacity style={styles.button} onPress={handlePost}>
        <Text style={styles.buttonText}>+ Đăng bài cứu trợ</Text>
      </TouchableOpacity>

      <PhoneModal
        visible={showPhoneModal}
        onClose={() => setShowPhoneModal(false)}
        onSuccess={(p) => setPhone(p)}
        onSave={(p) => {
          if (!user?.uid) return Promise.resolve();
          const usersCollection = process.env.EXPO_PUBLIC_FIRESTORE_USERS || 'users';
          return setDoc(
            doc(db, usersCollection, user.uid),
            { phone: p },
            { merge: true },
          );
        }}
      />
    </View>
  );
}

