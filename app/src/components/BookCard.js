import React from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BookCover from './BookCover';
import { useFavorites } from '../context/FavoritesContext';
import { colors, fonts, radius, shadow, spacing } from '../theme';
import { formatRating } from '../utils/format';

export default function BookCard({
  book,
  width = 140,
  coverHeight,
  onPress,
  style,
  showFavorite = false,
}) {
  const { isFavorite, toggleFavorite, pendingIds } = useFavorites();
  const favorite = isFavorite(book.id);
  const pending = pendingIds.includes(Number(book.id));

  const handleFavorite = async (event) => {
    event?.stopPropagation?.();
    const result = await toggleFavorite(book);
    if (!result.success && result.message) {
      Alert.alert('Gagal memperbarui favorit', result.message);
    }
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.wrapper, { width }, style, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`Buku ${book.title} oleh ${book.author}`}
    >
      <View style={[styles.coverWrapper, { height: coverHeight || width * 1.42 }]}>
        <BookCover
          uri={book.cover_url}
          title={book.title}
          width={width}
          height={coverHeight || width * 1.42}
          radiusValue={radius.lg}
        />
        {showFavorite ? (
          <Pressable
            onPress={handleFavorite}
            disabled={pending}
            style={styles.favoriteButton}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={favorite ? 'Hapus dari favorit' : 'Tambahkan ke favorit'}
          >
            {pending ? (
              <ActivityIndicator size="small" color={colors.accent} />
            ) : (
              <Ionicons
                name={favorite ? 'heart' : 'heart-outline'}
                size={17}
                color={favorite ? '#E11D48' : colors.primary}
              />
            )}
          </Pressable>
        ) : null}
      </View>

      <Text numberOfLines={2} style={styles.title}>
        {book.title}
      </Text>
      <Text numberOfLines={1} style={styles.author}>
        {book.author}
      </Text>
      <View style={styles.metaRow}>
        <Ionicons name="star" size={12} color={colors.star} />
        <Text style={styles.rating}>{formatRating(book.rating)}</Text>
        <View style={styles.dot} />
        <Text numberOfLines={1} style={styles.category}>
          {book.category_name}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexShrink: 0,
  },
  pressed: {
    opacity: 0.88,
  },
  coverWrapper: {
    width: '100%',
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginBottom: spacing.sm + 2,
    backgroundColor: colors.backgroundDeep,
    ...shadow.card,
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    ...shadow.card,
  },
  title: {
    fontFamily: fonts.semibold,
    fontSize: 13.5,
    lineHeight: 18,
    color: colors.primary,
    marginBottom: 2,
    letterSpacing: -0.2,
  },
  author: {
    fontFamily: fonts.regular,
    fontSize: 11.5,
    color: colors.secondary,
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    fontFamily: fonts.semibold,
    fontSize: 11,
    color: colors.primary,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.muted,
    marginHorizontal: 1,
  },
  category: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.secondary,
  },
});
