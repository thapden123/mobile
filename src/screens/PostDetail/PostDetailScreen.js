import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, Share, Linking, FlatList } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing } from '../../theme';
import styles from './PostDetailScreen.styles';
import { formatDate } from '../../utils/date';


export default function PostDetailScreen({ route, navigation, user }) {
  const { item } = route.params || {};
  const insets = useSafeAreaInsets();

  if (!item) {
    return (
      <View style={styles.center}>
        <Text>Không tìm thấy thông tin</Text>
      </View>
    );
  }

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${item.title}\nĐịa chỉ: ${item.location}\nMô tả: ${item.description || item.note}`,
      });
    } catch (error) {
      console.error(error.message);
    }
  };

  const formattedDate = formatDate(item.createdAt);

  return (
    <View style={styles.container}>
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        {/* Header Image Section */}
        <View style={styles.headerContainer}>
          {item.imageUrl || item.image ? (
            <Image source={{ uri: item.imageUrl || item.image }} style={styles.headerImage} />
          ) : (
            <View style={styles.noImageHeader}>
              <MaterialCommunityIcons name="candle" size={80} color={colors.primary} />
            </View>
          )}
          
          {/* Back Button */}
          <TouchableOpacity 
            style={[styles.backButton, { top: insets.top + spacing.sm }]} 
            onPress={() => navigation.goBack()}
          >
            <MaterialCommunityIcons name="chevron-left" size={30} color={colors.white} />
          </TouchableOpacity>
        </View>

        <View style={styles.contentCard}>
          <View style={styles.indicator} />
          
          <View style={styles.mainInfo}>
            <Text style={styles.title}>{item.title || 'Địa điểm thiện nguyện'}</Text>
            
            <View style={styles.dateTimeRow}>
              <MaterialCommunityIcons name="calendar-clock" size={16} color={colors.primary} />
              <Text style={styles.dateTimeText}>{formattedDate}</Text>
            </View>

            <View style={styles.locationRow}>
              <MaterialCommunityIcons name="map-marker-radius" size={16} color={colors.gray} />
              <Text style={styles.locationText}>{item.location || 'Chưa rõ địa chỉ'}</Text>
            </View>

            {item.phone && (
              <TouchableOpacity style={styles.phoneRow} onPress={() => Linking.openURL(`tel:${item.phone}`)}>
                <MaterialCommunityIcons name="phone-in-talk" size={16} color={colors.primary} />
                <Text style={styles.phoneText}>{item.phone}</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.divider} />

          <View style={styles.section}>
            <Text style={styles.description}>
              {item.description || item.note}
            </Text>
          </View>

          {/* Check-in Gallery Section */}
          {item.footprintImages && item.footprintImages.length > 0 && (
            <View style={styles.gallerySection}>
              <View style={styles.galleryHeader}>
                <Text style={styles.galleryTitle}>Những dấu chân đã đến đây</Text>
                <Text style={styles.galleryCount}>{item.footprintImages.length}</Text>
              </View>
              <FlatList
                data={item.footprintImages}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(img, index) => index.toString()}
                contentContainerStyle={styles.galleryList}
                renderItem={({ item: imgUri }) => (
                  <TouchableOpacity style={styles.galleryItem}>
                    <Image source={{ uri: imgUri }} style={styles.galleryImage} />
                  </TouchableOpacity>
                )}
              />
            </View>
          )}
        </View>
      </ScrollView>

      {/* Action Footer */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
        <TouchableOpacity style={styles.secondaryBtn} onPress={handleShare}>
          <MaterialCommunityIcons name="share-variant" size={20} color={colors.primary} />
          <Text style={styles.secondaryBtnText}>Chia sẻ</Text>
        </TouchableOpacity>
        
        {/* Chỉ hiện nút Đặt chân nếu không phải là chủ bài đăng */}
        {String(item?.userId).toLowerCase() !== String(user?.uid).toLowerCase() && (
          <TouchableOpacity 
            style={styles.primaryBtn} 
            onPress={() => navigation.navigate('CheckIn', { 
  postId: item.id,
  latitude: item.latitude,
  longitude: item.longitude,
})}
          >
            <MaterialCommunityIcons name="map-marker-check" size={22} color={colors.white} />
            <Text style={styles.primaryBtnText}>Đặt chân tại đây</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}