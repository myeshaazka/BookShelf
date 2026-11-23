import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BookCover from './BookCover';
import { colors, fonts, radius, shadow, spacing } from '../theme';
import { formatRating } from '../utils/format';

export default function BookRow({
  book,
  onPress,
  onAction,
  actionIcon = 'heart',
  actionColor = '#E11D48',
  style,
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, style, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`Buku ${book.title} oleh ${book.author}`}
    >
      <BookCover
        uri={book.cover_url}
        title={book.title}
        width={56}
        height={80}
        radiusValue={radius.md}
      />

      <View style={styles.info}>
        <Text numberOfLines={2} style={styles.title}>
          {book.title}
        </Text>
        <Text numberOfLines={1} style={styles.author}>
          {book.author}
        </Text>
        <View style={styles.metaRow}>
          <Ionicons name="star" size={12} color={colors.star} />
          <Text style={styles.rating}>{formatRating(book.rating)}</Text>
          <Text numberOfLines={1} style={styles.metaText}>
            · {book.category_name}
          </Text>
        </View>
      </View>

      {onAction ? (
        <Pressable
          onPress={(event) => {
            event?.stopPropagation?.();
            onAction(book);
          }}
          style={styles.actionButton}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Hapus dari favorit"
        >
          <Ionicons name={actionIcon} size={18} color={actionColor} />
        </Pressable>
      ) : (
        <Ionicons name="chevron-forward" size={18} color={colors.muted} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  pressed: {
    opacity: 0.88,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 19,
    color: colors.primary,
    letterSpacing: -0.2,
  },
  author: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.secondary,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 4,
  },
  rating: {
    fontFamily: fonts.semibold,
    fontSize: 11.5,
    color: colors.primary,
  },
  metaText: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 11.5,
    color: colors.secondary,
  },
  actionButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF1F2',
  },
});
