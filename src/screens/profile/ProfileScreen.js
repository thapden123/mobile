import React, { useEffect, useState } from 'react';
import {
  View, Text, Image, TouchableOpacity,
  TextInput, ScrollView, ActivityIndicator,
} from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../../config/firebase';
import { colors } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAlert } from '../../hooks/useAlert ';
import AlertModal from '../../components/AlertModal';
import ScreenHeader from '../../components/ScreenHeader';
import AsyncButton from '../../components/AsyncButton';
import { useAsyncAction } from '../../hooks/useAsyncAction';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../config/firebase';
import styles from './ProfileScreen.styles';

export default function ProfileScreen({ user, userProfile, navigation }) {
  const [profile, setProfile] = useState(null);
  const [phone, setPhone] = useState('');
  const [postCount, setPostCount] = useState(0);
  const [posts, setPosts] = useState([]);
  const [footprints, setFootprints] = useState([]);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const savePhoneAction = useAsyncAction();
  const {
    visible,
    message,
    showAlert,
    hideAlert,
    confirmText,
    cancelText,
    showCancel,
    onConfirm,
    onCancel,
  } = useAlert();

  useEffect(() => {
    if (!user) {
      setProfile(null);
      setPhone('');
      setLoading(false);
      return;
    }
    setLoading(true);
    setPosts([]);
    setPostCount(0);
    setFootprints([]);
    const savedPhone = userProfile?.phone || '';
    setProfile({
      name: userProfile?.name || user.displayName || '',
      email: userProfile?.email || user.email || '',
      avatarUrl: userProfile?.avatarUrl || user.photoURL || '',
      phone: savedPhone,
    });
    setPhone(savedPhone);
    setLoading(false);
  }, [user, userProfile]);

  const handleSavePhone = async () => {
    const currentPhone = (profile?.phone || '').trim();
    const nextPhone = phone.trim();
    if (nextPhone === currentPhone) {
      showAlert('Số điện thoại chưa thay đổi');
      return;
    }
    if (!nextPhone.match(/^(0|\+84)\d{9}$/)) {
      showAlert('Số điện thoại không hợp lệ');
      return;
    }
    if (!user?.uid) {
      showAlert('Không tìm thấy người dùng');
      return;
    }
    try {
      const usersCollection = process.env.EXPO_PUBLIC_FIRESTORE_USERS || 'users';
      await setDoc(
        doc(db, usersCollection, user.uid),
        { phone: nextPhone },
        { merge: true },
      );
      setProfile(prev => ({ ...prev, phone: nextPhone }));
      setPhone(nextPhone);
      setEditing(false);
    } catch (err) {
      showAlert(err?.message || 'Không lưu được số điện thoại');
    }
  };

  const handleLogout = () => {
    showAlert('Bạn chắc chắn muốn đăng xuất?', {
      showCancel: true,
      confirmText: 'Đăng xuất',
      cancelText: 'Huỷ',
      onConfirm: async () => {
        try {
          await signOut(auth);
          navigation.reset({
            index: 0,
            routes: [{ name: 'Map' }],
          });
        } catch (err) {
          showAlert(err?.message || 'Đăng xuất thất bại');
        }
      },
    });
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Chưa rõ';
    const d = new Date(dateStr);
    return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
  };
  const joinDate = formatDate(user?.metadata?.creationTime);
  const isSaveDisabled = phone.trim() === (profile?.phone || '').trim();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ScreenHeader title="Hồ sơ" />

      <View style={styles.avatarSection}>
        <Image
          source={{ uri: user?.photoURL || profile?.avatarUrl || 'https://cdn-icons-png.flaticon.com/512/149/149071.png' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>{user?.displayName || profile?.name || 'Người dùng'}</Text>
        <Text style={styles.email}>{user?.email || profile?.email || ''}</Text>
        <Text style={styles.joinDate}>Tham gia từ: {joinDate}</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statsRow}>
            <MaterialCommunityIcons name="candle" size={20} color={colors.primary} style={styles.statsIcon} />
            <Text style={styles.statsLabel}>Thắp đèn:</Text>
            <Text style={styles.statsValue}>{postCount}</Text>
          </View>
          <View style={styles.statsRow}>
            <MaterialCommunityIcons name="shoe-print" size={20} color={colors.primary} style={styles.statsIcon} />
            <Text style={styles.statsLabel}>Dấu chân:</Text>
            <Text style={styles.statsValue}>{footprints.length}</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Số điện thoại</Text>
        {editing ? (
          <View style={styles.editRow}>
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholder="Nhập số điện thoại"
              placeholderTextColor={colors.gray}
              autoFocus
            />
            <AsyncButton
              style={[styles.saveBtn, isSaveDisabled && styles.saveBtnDisabled]}
              onPress={() => savePhoneAction.run(handleSavePhone)}
              disabled={isSaveDisabled}
              loading={savePhoneAction.loading}
            >
              <Text style={[styles.saveBtnText, isSaveDisabled && styles.saveBtnTextDisabled]}>Lưu</Text>
            </AsyncButton>
          </View>
        ) : profile?.phone ? (
          <View style={styles.phoneRow}>
            <Text style={styles.phoneText}>{profile.phone}</Text>
            <TouchableOpacity onPress={() => setEditing(true)}>
              <Text style={styles.editText}>Đổi số điện thoại</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.phoneRow} onPress={() => setEditing(true)}>
            <Text style={styles.phoneText}>
              {profile?.phone || 'Chưa cập nhật'}
            </Text>
            <Text style={styles.editText}>Thêm</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Danh sách điểm đã ghim</Text>
        {posts.length === 0 ? (
          <Text style={styles.emptyText}>Bạn chưa thắp ngọn nến nào.</Text>
        ) : (
          posts.map(post => (
            <View key={post.id} style={styles.postItem}>
              <View style={styles.postIconWrapper}>
                <MaterialCommunityIcons name="candle" size={24} color={colors.primary} />
              </View>
              <View style={styles.postInfo}>
                <Text style={styles.postTitle}>{post.title || 'Chưa có tiêu đề'}</Text>
                <Text style={styles.postDesc} numberOfLines={1}>{post.description || 'Chưa có mô tả'}</Text>
              </View>
            </View>
          ))
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Danh sách dấu chân</Text>
        {footprints.length === 0 ? (
          <Text style={styles.emptyText}>Bạn chưa để lại dấu chân nào.</Text>
        ) : (
          footprints.map(footprint => (
            <View key={footprint.id} style={styles.postItem}>
              <View style={styles.postIconWrapper}>
                <MaterialCommunityIcons name="shoe-print" size={24} color={colors.primary} />
              </View>
              <View style={styles.postInfo}>
                <Text style={styles.postTitle}>{footprint.postTitle || 'Điểm ghim ẩn danh'}</Text>
                <Text style={styles.postDesc} numberOfLines={1}>{footprint.postDescription || 'Không có mô tả'}</Text>
              </View>
            </View>
          ))
        )}
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Đăng xuất</Text>
      </TouchableOpacity>

      <AlertModal
        visible={visible}
        message={message}
        onClose={hideAlert}
        onConfirm={onConfirm}
        onCancel={onCancel}
        confirmText={confirmText}
        cancelText={cancelText}
        showCancel={showCancel}
      />
    </ScrollView>
  );
}

