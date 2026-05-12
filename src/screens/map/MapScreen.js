import React, { useEffect, useState, useRef } from 'react';
import { View, TouchableOpacity, Text, Modal, Image, TextInput, Linking, Platform } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import OSMMap from '../../components/osm/OSMMap';
import styles from './MapScreen.styles';
import AsyncButton from '../../components/AsyncButton';
import { useAsyncAction } from '../../hooks/useAsyncAction';
import { colors } from '../../theme';
import { useAlert } from '../../hooks/useAlert ';
import AlertModal from '../../components/AlertModal';
import { getPosts } from '../../api/posts';

export default function MapScreen({ navigation, user }) {
  const [posts, setPosts] = useState([]);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const mapRef = useRef(null);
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

  const gps = useAsyncAction();
  const post = useAsyncAction();
  const search = useAsyncAction();

  const handleGPS = async () => {
    try {
      const currentPermission = await Location.getForegroundPermissionsAsync();
      let permission = currentPermission;

      if (permission.status !== 'granted' && permission.canAskAgain) {
        permission = await Location.requestForegroundPermissionsAsync();
      }

      if (permission.status !== 'granted') {
        showAlert('Vui lòng cấp quyền vị trí để định vị.', {
          showCancel: true,
          confirmText: 'Mở cài đặt',
          cancelText: 'Đóng',
          onConfirm: () => Linking.openSettings(),
        });
        return;
      }

      const servicesEnabled = await Location.hasServicesEnabledAsync();
      if (!servicesEnabled && Platform.OS === 'android') {
        await Location.enableNetworkProviderAsync();
      }

      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Highest });
      if (mapRef.current && mapRef.current.setUserLocation) {
        mapRef.current.setUserLocation(pos.coords.latitude, pos.coords.longitude);
      }
    } catch (err) {
      showAlert('Không lấy được vị trí hiện tại.');
    }
  };

  useEffect(() => {
    let isActive = true;
    const loadPosts = async () => {
      try {
        const data = await getPosts();
        if (isActive) setPosts(Array.isArray(data) ? data : []);
      } catch {
        if (isActive) setPosts([]);
      }
    };
    loadPosts();
    return () => {
      isActive = false;
    };
  }, []);

  const handlePost = () => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    navigation.navigate('Post');
  };

  const handleSearch = async () => {
    const keyword = searchQuery.trim();
    if (!keyword) {
      showAlert('Nhập từ khoá để tìm kiếm.');
      return;
    }
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(keyword)}`;
      const res = await fetch(url, {
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'lanh-app',
        },
      });
      const data = await res.json();
      if (!data || data.length === 0) {
        showAlert('Không tìm thấy địa điểm phù hợp.');
        return;
      }
      const lat = parseFloat(data[0].lat);
      const lng = parseFloat(data[0].lon);
      if (mapRef.current && mapRef.current.flyTo) {
        mapRef.current.flyTo(lat, lng, 16);
      }
    } catch (err) {
      showAlert('Tìm kiếm thất bại.');
    }
  };

  const markers = posts
    .filter(p => p.coordinates?.latitude && p.coordinates?.longitude)
    .map(p => ({
      id: p.id || p._id,
      lat: p.coordinates.latitude,
      lng: p.coordinates.longitude,
      title: p.location,
      description: p.note,
    }));

  return (
    <View style={styles.container}>
      <OSMMap
        ref={mapRef}
        markers={markers}
        initialCenter={{ lat: 10.8231, lng: 106.6297 }}
        zoom={12}
        onMarkerPress={(marker) => {
          if (!user) setShowLoginModal(true);
        }}
      />

      <View style={styles.topBar}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Tìm kiếm..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={() => search.run(handleSearch)}
            returnKeyType="search"
            placeholderTextColor="#999"
          />
        </View>

        <AsyncButton
          style={styles.gpsBtn}
          onPress={() => gps.run(handleGPS)}
          loading={gps.loading}
          indicatorColor={colors.primary}
        >
          <MaterialIcons name="my-location" size={24} color={colors.primary} />
        </AsyncButton>

        {user ? (
          <TouchableOpacity
            style={styles.avatarBtn}
            onPress={() => navigation.navigate('Profile')}
          >
            <Image
              source={{ uri: user.photoURL || 'https://cdn-icons-png.flaticon.com/512/149/149071.png' }}
              style={styles.avatar}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.loginBtn}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.loginBtnText}>Đăng nhập</Text>
          </TouchableOpacity>
        )}
      </View>

      <AsyncButton style={styles.postButton} onPress={() => post.run(handlePost)} loading={post.loading}>
        <Text style={styles.postButtonText}>+ Thắp đèn</Text>
      </AsyncButton>

      <Modal visible={showLoginModal} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Yêu cầu đăng nhập</Text>
            <Text style={styles.modalSubtitle}>
              Bạn cần đăng nhập để thực hiện chức năng này
            </Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {
                setShowLoginModal(false);
                navigation.navigate('Login');
              }}
            >
              <Text style={styles.modalButtonText}>Đăng nhập</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowLoginModal(false)}>
              <Text style={styles.modalSkip}>Để sau</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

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

