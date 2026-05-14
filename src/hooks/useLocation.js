import { useState } from 'react';
import { Alert, Linking } from 'react-native';
import * as Location from 'expo-location';

export const useLocation = () => {
  const [location, setLocation] = useState('');
  const [coordinates, setCoordinates] = useState(null);
  const [loading, setLoading] = useState(false);

  const doFetch = async () => {
    const currentLoc = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    const coords = {
      latitude: currentLoc.coords.latitude,
      longitude: currentLoc.coords.longitude,
    };
    setCoordinates(coords);

    const reverse = await Location.reverseGeocodeAsync(coords);

    if (reverse?.length > 0) {
      const place = reverse[0];
      const addressParts = [
        place.name && place.name !== place.street && place.name !== place.streetNumber
          ? place.name : null,
        place.streetNumber
          ? `${place.streetNumber} ${place.street || ''}`.trim()
          : place.street,
        place.district || place.subregion,
        place.city,
        place.region,
      ].filter(Boolean);

      const uniqueParts = addressParts.reduce((acc, cur) => {
        if (!acc.includes(cur)) acc.push(cur);
        return acc;
      }, []);

      setLocation(uniqueParts.join(', ') || 'Không thể xác định địa chỉ chi tiết');
    } else {
      setLocation(`${coords.latitude}, ${coords.longitude}`);
    }
  };

  const fetchLocation = async () => {
    setLoading(true);
    try {
      const { status, canAskAgain } = await Location.requestForegroundPermissionsAsync();

      if (status === 'granted') {
        await doFetch();
        return;
      }

      if (!canAskAgain) {
        Alert.alert(
          'Cần quyền vị trí',
          'Vui lòng cấp quyền vị trí trong Cài đặt.',
          [
            { text: 'Hủy', style: 'cancel' },
            { text: 'Mở Cài đặt', onPress: () => Linking.openSettings() },
          ]
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return { location, coordinates, loading, fetchLocation };
};