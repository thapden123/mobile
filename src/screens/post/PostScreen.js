import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, Switch } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import ScreenHeader from '../../components/screenheader/ScreenHeader';
import AsyncButton from '../../components/asyncbutton/AsyncButton';
import AlertModal from '../../components/alertmodal/AlertModal';
import { useAsyncAction } from '../../hooks/useAsyncAction';
import { useAlert } from '../../hooks/useAlert';
import { useLocation } from '../../hooks/useLocation';
import { usePostForm } from './usePostForm';
import { colors } from '../../theme';
import styles from './PostScreen.styles';

export default function PostScreen({ user }) {
  const navigation = useNavigation();
  const { location, coordinates, loading: locationLoading, fetchLocation } = useLocation();
  const {
    image, setImage,
    title, setTitle,
    note, setNote,
    isPhonePublic, setIsPhonePublic,
    phone, setPhone,
    isFormValid,
    wordCount,
    submitPost,
  } = usePostForm(user);
  const postAction = useAsyncAction();
  const { visible, message, showAlert, hideAlert, confirmText, cancelText, showCancel, onConfirm, onCancel } = useAlert();

  const pickImage = async () => {
    const { granted } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!granted) { showAlert('Bạn cần cấp quyền truy cập thư viện ảnh'); return; }
    const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.8 });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const takePhoto = async () => {
    const { granted } = await ImagePicker.requestCameraPermissionsAsync();
    if (!granted) { showAlert('Bạn cần cấp quyền truy cập camera'); return; }
    const result = await ImagePicker.launchCameraAsync({ allowsEditing: false, quality: 0.8 });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const handlePost = async () => {
    try {
      await postAction.run(() => submitPost({ location, coordinates }));
      showAlert('Cảm ơn bạn đã thắp sáng thêm 1 điểm', { onConfirm: () => navigation.goBack() });
    } catch (err) {
      showAlert(err.message || 'Vui lòng thử lại sau');
    }
  };

  const titleWordCount = wordCount(title);
  const noteWordCount = wordCount(note);

  return (
    <View style={styles.container}>
      <ScreenHeader title="Tạo điểm ghim" />
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">

        <View style={styles.section}>
          <Text style={styles.label}>Hình ảnh</Text>
          {image ? (
            <View style={styles.imageContainer}>
              <Image source={{ uri: image }} style={styles.image} />
              <View style={styles.changeImageActions}>
                <TouchableOpacity style={styles.changeImageBtn} onPress={takePhoto} disabled={postAction.loading}>
                  <MaterialCommunityIcons name="camera" size={16} color={colors.white} />
                  <Text style={styles.changeImageText}>Chụp lại</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.changeImageBtn} onPress={pickImage} disabled={postAction.loading}>
                  <MaterialCommunityIcons name="image" size={16} color={colors.white} />
                  <Text style={styles.changeImageText}>Đổi ảnh</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={styles.imageActions}>
              <TouchableOpacity style={styles.imageActionBtn} onPress={takePhoto} disabled={postAction.loading}>
                <MaterialCommunityIcons name="camera" size={24} color={colors.primary} />
                <Text style={styles.imageActionText}>Chụp ảnh</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.imageActionBtn} onPress={pickImage} disabled={postAction.loading}>
                <MaterialCommunityIcons name="image" size={24} color={colors.primary} />
                <Text style={styles.imageActionText}>Chọn ảnh</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Vị trí</Text>
          <View style={styles.locationContainer}>
            <MaterialCommunityIcons name="map-marker" size={20} color={colors.primary} style={styles.locIcon} />
            <Text style={styles.locationText}>{location || 'Chưa lấy vị trí'}</Text>
          </View>
          <AsyncButton style={styles.locationBtn} onPress={fetchLocation} loading={locationLoading} disabled={postAction.loading}>
            <Text style={styles.locationBtnText}>Lấy vị trí hiện tại</Text>
          </AsyncButton>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Tiêu đề</Text>
          <TextInput
            style={styles.inputSingle}
            placeholder="Tên ngắn gọn, vd: Bà cụ bán vé số (5-10 từ)"
            placeholderTextColor={colors.gray}
            value={title}
            onChangeText={setTitle}
            editable={!postAction.loading}
          />
          <Text style={{ fontSize: 12, color: (titleWordCount >= 5 && titleWordCount <= 10) ? colors.primary : colors.gray, marginTop: 4, textAlign: 'right' }}>
            {titleWordCount}/10 từ
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Mô tả</Text>
          <TextInput
            style={styles.input}
            multiline
            numberOfLines={4}
            placeholder="Mô tả hoàn cảnh, đặc điểm... (5-20 từ)"
            placeholderTextColor={colors.gray}
            value={note}
            onChangeText={setNote}
            editable={!postAction.loading}
          />
          <Text style={{ fontSize: 12, color: (noteWordCount >= 5 && noteWordCount <= 20) ? colors.primary : colors.gray, marginTop: 4, textAlign: 'right' }}>
            {noteWordCount}/20 từ
          </Text>
        </View>

        <View style={styles.switchSection}>
          <View style={styles.switchLabelContainer}>
            <Text style={styles.label}>SĐT người cần giúp</Text>
          </View>
          <Switch
            value={isPhonePublic}
            onValueChange={setIsPhonePublic}
            disabled={postAction.loading}
            trackColor={{ false: colors.grayLight, true: colors.primary + '80' }}
            thumbColor={isPhonePublic ? colors.primary : colors.gray}
          />
        </View>

        {isPhonePublic && (
          <View style={styles.section}>
            <TextInput
              style={styles.inputSingle}
              placeholder="Nhập số điện thoại người cần giúp"
              placeholderTextColor={colors.gray}
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
              editable={!postAction.loading}
            />
          </View>
        )}

        <AsyncButton
          style={[styles.submitBtn, !isFormValid && { backgroundColor: colors.gray }]}
          onPress={handlePost}
          disabled={!isFormValid || postAction.loading}
          loading={postAction.loading}
        >
          <Text style={styles.submitBtnText}>Thêm điểm ghim</Text>
        </AsyncButton>
      </ScrollView>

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
    </View>
  );
}