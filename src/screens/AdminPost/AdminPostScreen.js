import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator, RefreshControl
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import ScreenHeader from '../../components/screenheader/ScreenHeader';
import { useAlert } from '../../hooks/useAlert';
import { getPendingPosts, approvePost, rejectPost } from '../../api/posts';
import { colors } from '../../theme';
import styles from './AdminPostScreen.styles';

export default function AdminPostScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { showAlert } = useAlert();

  const fetchPosts = useCallback(async () => {
    try {
      const data = await getPendingPosts();
      setPosts(data || []);
    } catch (err) {
      showAlert('Không thể lấy danh sách bài đăng.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchPosts();
  };

  const handleApprove = (id) => {
    showAlert('Xác nhận duyệt bài đăng này?', {
      showCancel: true,
      onConfirm: async () => {
        try {
          await approvePost(id);
          setPosts(prev => prev.filter(p => p.id !== id));
        } catch (err) {
          showAlert(err.message || 'Duyệt bài thất bại.');
        }
      }
    });
  };

  const handleReject = (id) => {
    showAlert('Xác nhận từ chối bài đăng này?', {
      showCancel: true,
      confirmText: 'Từ chối',
      onConfirm: async () => {
        try {
          await rejectPost(id);
          setPosts(prev => prev.filter(p => p.id !== id));
        } catch (err) {
          showAlert(err.message || 'Từ chối bài thất bại.');
        }
      }
    });
  };


  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {item.imageUrl ? (
        <Image source={{ uri: item.imageUrl }} style={styles.cardImage} />
      ) : (
        <View style={styles.cardImage}>
          <MaterialCommunityIcons name="image-off" size={40} color={colors.gray} />
        </View>
      )}
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle}>{item.title || 'Không có tiêu đề'}</Text>
        <Text style={styles.cardLocation}>
          <MaterialCommunityIcons name="map-marker" size={14} /> {item.location}
        </Text>
        <Text style={styles.cardNote}>{item.note || item.description}</Text>
      </View>
      <View style={styles.cardFooter}>
        <TouchableOpacity
          style={styles.rejectBtn}
          onPress={() => handleReject(item.id)}
        >
          <Text style={styles.rejectBtnText}>Từ chối</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.approveBtn}
          onPress={() => handleApprove(item.id)}
        >
          <Text style={styles.approveBtnText}>Duyệt bài</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading && !refreshing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScreenHeader title="Phê duyệt ghim" />

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons name="check-all" size={60} color={colors.gray} />
            <Text style={styles.emptyText}>Hiện không có bài đăng nào cần phê duyệt.</Text>
          </View>
        }
      />

    </View>
  );
}
