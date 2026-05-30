import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, RefreshControl, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import ScreenHeader from '../../components/screenheader/ScreenHeader';
import { useAlert } from '../../hooks/useAlert';
import { getFeedbacks } from '../../api/feedbacks';
import { formatDate } from '../../utils/date';
import { colors } from '../../theme';
import styles from './AdminFeedbackScreen.styles';

export default function AdminFeedbackScreen() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const limit = 10;
  const { showAlert } = useAlert();

  const loadFeedbacks = useCallback(async (mode = 'initial') => {
    if (mode === 'more' && (loadingMore || !nextCursor)) return;

    if (mode === 'initial') setLoading(true);
    if (mode === 'refresh') setRefreshing(true);
    if (mode === 'more') setLoadingMore(true);

    try {
      const cursor = mode === 'more' ? nextCursor : null;
      const data = await getFeedbacks(cursor, limit);
      const items = data?.items || [];

      setFeedbacks((prev) => (mode === 'more' ? [...prev, ...items] : items));
      setNextCursor(data?.nextCursor || null);
    } catch (err) {
      if (mode !== 'more') showAlert(err?.message || 'Không thể tải góp ý.');
    } finally {
      if (mode === 'initial') setLoading(false);
      if (mode === 'refresh') setRefreshing(false);
      if (mode === 'more') setLoadingMore(false);
    }
  }, [limit, loadingMore, nextCursor]);

  useEffect(() => {
    loadFeedbacks('initial');
  }, [loadFeedbacks]);

  const handleRefresh = () => loadFeedbacks('refresh');
  const handleLoadMore = () => loadFeedbacks('more');

  const renderItem = ({ item }) => (
    (() => {
      const safeName = item?.userName || 'Nguoi dung';
      const safeEmail = item?.userEmail || '';
      const safeContent = item?.content || '';
      const safeTime = formatDate(item?.createdAt);
      const avatarUrl = item?.userAvatar || '';

      return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardHeaderLeft}>
          <View style={styles.avatarCircle}>
            {avatarUrl ? (
              <Image source={{ uri: avatarUrl }} style={styles.avatarImage} />
            ) : (
              <Text style={styles.avatarText}>{safeName.charAt(0)}</Text>
            )}
          </View>
          <View>
            <Text style={styles.cardTitle}>{safeName}</Text>
            {!!safeEmail && <Text style={styles.cardEmail}>{safeEmail}</Text>}
          </View>
        </View>
        <Text style={styles.cardTime}>{safeTime}</Text>
      </View>
      <Text style={styles.cardContent}>{safeContent}</Text>
    </View>
      );
    })()
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <ScreenHeader title="Góp ý" />
        <View style={styles.emptyContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScreenHeader title="Góp ý" />

      <FlatList
        data={feedbacks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        onEndReachedThreshold={0.4}
        onEndReached={handleLoadMore}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={[colors.primary]} />
        }
        ListFooterComponent={
          loadingMore ? (
            <View style={styles.emptyContainer}>
              <ActivityIndicator size="small" color={colors.primary} />
            </View>
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons name="comment-alert" size={56} color={colors.gray} />
            <Text style={styles.emptyText}>Chưa có góp ý nào.</Text>
          </View>
        }
      />

    </View>
  );
}
