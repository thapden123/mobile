import React, { useState } from 'react';
import {
  View, Text, Image, TouchableOpacity, ScrollView,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import AlertModal from '../../components/alertmodal/AlertModal';
import AsyncButton from '../../components/asyncbutton/AsyncButton';
import { useAlert } from '../../hooks/useAlert';
import { useLocation } from '../../hooks/useLocation';
import { checkIn } from '../../api/footprints';
import { colors } from '../../theme';
import styles from './CheckinScreen.styles';

export default function CheckInScreen({ navigation, route }) {
  const { postId, latitude: postLat, longitude: postLng } = route.params;
  const [selectedImage, setSelectedImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const { visible, message, showAlert, hideAlert, confirmText, cancelText, showCancel, onConfirm, onCancel } = useAlert();
  const { coordinates, fetchLocation } = useLocation();

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      allowsEditing: false,
    });
    if (!result.canceled && result.assets?.[0]) {
      setSelectedImage(result.assets[0].uri);
    }
  };

const getDistanceMeters = (lat1, lng1, lat2, lng2) => {
  const R = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

  const handleTakePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') { showAlert('Cần quyền truy cập camera.'); return; }
    const result = await ImagePicker.launchCameraAsync({
      quality: 0.8,
      allowsEditing: false,
    });
    if (!result.canceled && result.assets?.[0]) {
      setSelectedImage(result.assets[0].uri);
    }
  };

const handleSubmit = async () => {
  setSubmitting(true);
  try {
    let lat = coordinates?.latitude;
    let lng = coordinates?.longitude;

    if (!lat || !lng) {
      const fetched = await fetchLocation();
      lat = fetched?.latitude;
      lng = fetched?.longitude;
    }

    if (!lat || !lng) {
      showAlert('Không lấy được vị trí. Vui lòng thử lại.');
      return;
    }

    const distance = getDistanceMeters(lat, lng, postLat, postLng);
    if (distance > 100) {
      showAlert(`Bạn đang cách điểm cứu trợ ${Math.round(distance)}m. Cần ở trong bán kính 100m để check-in.`);
      return;
    }

    await checkIn(postId, lat, lng, selectedImage ? { uri: selectedImage } : null);
    showAlert('Đặt chân thành công! Cảm ơn bạn đã lan toả yêu thương.', {
      onConfirm: () => navigation.goBack()
    });
  } catch (e) {
    const msg = typeof e === 'string' ? e : e?.message || 'Check-in thất bại.';
    showAlert(msg);
  } finally {
    setSubmitting(false);
  }
};

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Đặt chân</Text>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <Text style={styles.label}>Ảnh (tuỳ chọn)</Text>

        {selectedImage ? (
  <View>
    <View style={styles.previewContainer}>
      <Image
        key={selectedImage}
        source={{ uri: selectedImage }}
        style={styles.preview}
        resizeMode="contain"
      />
      <TouchableOpacity style={styles.removeBtn} onPress={() => setSelectedImage(null)}>
        <Ionicons name="close-circle" size={28} color={colors.primary} />
      </TouchableOpacity>
    </View>
    <View style={styles.changeImageRow}>
      <TouchableOpacity style={styles.changeImageBtn} onPress={handleTakePhoto}>
        <Ionicons name="camera-outline" size={20} color={colors.primary} />
        <Text style={styles.changeImageText}>Chụp lại</Text>
      </TouchableOpacity>
      <View style={styles.changeDivider} />
      <TouchableOpacity style={styles.changeImageBtn} onPress={handlePickImage}>
        <MaterialCommunityIcons name="image-outline" size={20} color={colors.primary} />
        <Text style={styles.changeImageText}>Chọn ảnh khác</Text>
      </TouchableOpacity>
    </View>
  </View>
) : (
          <View style={styles.imagePicker}>
            <TouchableOpacity style={styles.imagePickerBtn} onPress={handleTakePhoto}>
              <Ionicons name="camera-outline" size={28} color={colors.primary} />
              <Text style={styles.imagePickerText}>Chụp ảnh</Text>
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.imagePickerBtn} onPress={handlePickImage}>
              <MaterialCommunityIcons name="image-outline" size={28} color={colors.primary} />
              <Text style={styles.imagePickerText}>Thư viện</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.locationSection}>
          <Text style={styles.label}>Vị trí của bạn</Text>
          <View style={styles.locationCard}>
            <View style={styles.locationInfo}>
              <MaterialCommunityIcons 
                name="crosshairs-gps" 
                size={24} 
                color={coordinates ? colors.primary : colors.gray} 
              />
              <View style={styles.locationTexts}>
                {coordinates ? (
                  <>
                    <Text style={styles.coordsText}>
                      {coordinates.latitude.toFixed(6)}, {coordinates.longitude.toFixed(6)}
                    </Text>
                    {(() => {
                      const dist = getDistanceMeters(coordinates.latitude, coordinates.longitude, postLat, postLng);
                      const isNear = dist <= 100;
                      return (
                        <Text style={[styles.distanceText, { color: isNear ? colors.success || '#4CAF50' : colors.error || '#F44336' }]}>
                          {isNear ? 'Đang trong vùng cho phép' : `Cách điểm cứu trợ ${Math.round(dist)}m`}
                        </Text>
                      );
                    })()}
                  </>
                ) : (
                  <Text style={styles.noCoordsText}>Chưa xác định vị trí</Text>
                )}
              </View>
            </View>
            <TouchableOpacity 
              style={styles.refreshLocBtn} 
              onPress={() => fetchLocation()}
            >
              <Ionicons name="refresh" size={20} color={colors.primary} />
              <Text style={styles.refreshLocText}>Cập nhật</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.hint}>
          Ảnh của bạn sẽ hiển thị trong phần dấu chân của bài đăng này.
        </Text>
      </ScrollView>

      <View style={styles.footer}>
        <AsyncButton
          style={[styles.submitBtn, !coordinates && styles.submitBtnDisabled]}
          onPress={handleSubmit}
          loading={submitting}
          disabled={!coordinates}
          indicatorColor={colors.white}
        >
          <Text style={styles.submitBtnText}>Xác nhận</Text>
        </AsyncButton>
      </View>

      <AlertModal visible={visible} message={message} onClose={hideAlert} onConfirm={onConfirm} onCancel={onCancel} confirmText={confirmText} cancelText={cancelText} showCancel={showCancel} />
    </View>
  );
}