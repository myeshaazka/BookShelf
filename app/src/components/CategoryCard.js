import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getCategoryStyle } from '../constants/categories';
import { colors, fonts, radius, shadow, spacing } from '../theme';

export default function CategoryCard({ category, width, onPress, style }) {
  const palette = getCategoryStyle(category?.name);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { width, backgroundColor: colors.surface },
        pressed && styles.pressed,
        style,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Kategori ${category?.name || ''}, ${category?.book_count || 0} buku`}
    >
      <View style={styles.topRow}>
        <View style={[styles.iconCircle, { backgroundColor: palette.background }]}>
          <Ionicons name={palette.icon} size={20} color={palette.tint} />
        </View>
        <Ionicons name="arrow-up-outline" size={16} color={colors.muted} style={styles.arrow} />
      </View>

      <View style={styles.mainInfo}>
        <Text style={styles.name}>{category?.name}</Text>
        <Text numberOfLines={2} style={styles.description}>
          {category?.description}
        </Text>
      </View>

      <View style={styles.footer}>
        <View style={[styles.countBadge, { backgroundColor: palette.background }]}>
          <Text style={[styles.count, { color: palette.tint }]}>{category?.book_count || 0} buku</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    padding: spacing.xl,
    minHeight: 176,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrow: {
    transform: [{ rotate: '45deg' }],
  },
  mainInfo: {
    marginTop: spacing.lg,
  },
  name: {
    fontFamily: fonts.bold,
    fontSize: 16.5,
    color: colors.primary,
    letterSpacing: -0.2,
  },
  description: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.secondary,
    marginTop: 5,
  },
  footer: {
    marginTop: spacing.lg,
    flexDirection: 'row',
  },
  countBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  count: {
    fontFamily: fonts.semibold,
    fontSize: 11.5,
  },
});
