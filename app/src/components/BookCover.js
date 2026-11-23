import React, { useEffect, useMemo, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, gradients, radius } from '../theme';

const hashString = (value = '') => {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = value.charCodeAt(index) + ((hash << 5) - hash);
  }
  return hash;
};

/**
 * Cover buku dengan fallback:
 * 1. Gambar asli (uri)
 * 2. Fallback OpenLibrary Medium jika resolusi Large 404
 * 3. Fallback modern gradient + judul jika koneksi/gambar gagal
 */
export default function BookCover({ uri, title = '', width = 120, height = 170, style, radiusValue = radius.md }) {
  const [currentUri, setCurrentUri] = useState(uri);
  const [hasError, setHasError] = useState(!uri);

  useEffect(() => {
    setCurrentUri(uri);
    setHasError(!uri);
  }, [uri]);

  const handleError = () => {
    // Jika OpenLibrary -L.jpg gagal (biasanya 404), coba versi -M.jpg
    if (currentUri && currentUri.includes('openlibrary.org') && currentUri.includes('-L.jpg')) {
      const mediumUrl = currentUri
        .replace('-L.jpg?default=false', '-M.jpg')
        .replace('-L.jpg', '-M.jpg')
        .replace('?default=false', '');
      if (mediumUrl !== currentUri) {
        setCurrentUri(mediumUrl);
        return;
      }
    }
    setHasError(true);
  };

  const palette = useMemo(
    () => gradients.fallback[Math.abs(hashString(title)) % gradients.fallback.length],
    [title]
  );

  return (
    <View
      style={[
        styles.wrapper,
        { width, height, borderRadius: radiusValue, backgroundColor: colors.backgroundDeep },
        style,
      ]}
    >
      {!hasError && currentUri ? (
        <Image
          source={{ uri: currentUri }}
          style={[StyleSheet.absoluteFillObject, { width: '100%', height: '100%' }]}
          resizeMode="cover"
          onError={handleError}
        />
      ) : (
        <LinearGradient
          colors={palette}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.fallback}
        >
          <View style={styles.spine} />
          <Ionicons
            name="book-outline"
            size={Math.max(16, width * 0.14)}
            color="rgba(255,255,255,0.7)"
          />
          <Text
            numberOfLines={4}
            style={[
              styles.fallbackTitle,
              {
                fontSize: Math.max(11, width * 0.115),
                lineHeight: Math.max(15, width * 0.15),
              },
            ]}
          >
            {title || 'BookShelf'}
          </Text>
          <Text style={[styles.fallbackBrand, { fontSize: Math.max(6, width * 0.055) }]}>
            BOOKSHELF
          </Text>
        </LinearGradient>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    overflow: 'hidden',
  },
  fallback: {
    flex: 1,
    padding: 10,
    justifyContent: 'space-between',
  },
  spine: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: 'rgba(0,0,0,0.12)',
  },
  fallbackTitle: {
    fontFamily: fonts.bold,
    color: 'rgba(255,255,255,0.95)',
    letterSpacing: -0.2,
  },
  fallbackBrand: {
    fontFamily: fonts.bold,
    letterSpacing: 1.4,
    color: 'rgba(255,255,255,0.6)',
  },
});
