import React from 'react';
import { View, Text, Image } from 'react-native';
import Candle from '../../components/candle/Candle';
import ScreenHeader from '../../components/screenheader/ScreenHeader';
import { useAlert } from '../../hooks/useAlert';
import AlertModal from '../../components/alertmodal/AlertModal';
import { useNavigation } from '@react-navigation/native';
import { GoogleAuthProvider, signInWithCredential } from 'firebase/auth';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import { auth } from '../../config/firebase';
import AsyncButton from '../../components/asyncbutton/AsyncButton';
import { useAsyncAction } from '../../hooks/useAsyncAction';
import styles from './LoginScreen.styles';

GoogleSignin.configure({
  webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
});

export default function LoginScreen() {
  const { run, loading } = useAsyncAction();
  const navigation = useNavigation();
  const { visible, message, showAlert, hideAlert } = useAlert();

  const handleGoogleLogin = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      await GoogleSignin.signOut();
      let signInResult;
      try {
        signInResult = await GoogleSignin.signIn();
      } catch (err) {
        if (err?.code === statusCodes.SIGN_IN_CANCELLED) return;
        throw err;
      }
      const idToken = signInResult.data?.idToken ?? signInResult.idToken;

      if (!idToken) return;

      const credential = GoogleAuthProvider.credential(idToken);
      const result = await signInWithCredential(auth, credential);

      navigation.reset({
        index: 0,
        routes: [{ name: 'Map' }],
      });
    } catch (err) {
      showAlert(err?.message || 'Đăng nhập thất bại');
    }
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="Đăng nhập" />
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Candle width={40} height={60} />
        </View>
        <Text style={styles.title}>Trạm tích phước</Text>
        <AsyncButton
          style={styles.googleButton}
          onPress={() => run(handleGoogleLogin)}
          loading={loading}
        >
          <Text style={styles.googleButtonText}>Đăng nhập bằng Google</Text>
        </AsyncButton>
      </View>
      <AlertModal visible={visible} message={message} onClose={hideAlert} />
    </View>
  );
}

