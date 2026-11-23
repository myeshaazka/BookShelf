import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius, shadow } from '../theme';
import { getCategoryStyle } from '../constants/categories';

export default function CategoryChip({ category, active, onPress }) {
  const palette = getCategoryStyle(category?.name);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        active && styles.chipActive,
        pressed && styles.pressed,
      ]}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
    >
      {category ? (
        <Ionicons
          name={palette.icon}
          size={14}
          color={active ? colors.white : palette.tint}
        />
      ) : (
        <Ionicons name="apps-outline" size={14} color={active ? colors.white : colors.secondary} />
      )}
      <Text style={[styles.label, active && styles.labelActive]}>
        {category ? category.name : 'Semua'}
      </Text>
      {category ? (
        <View style={[styles.badge, active && styles.badgeActive]}>
          <Text style={[styles.badgeText, active && styles.badgeTextActive]}>
            {category.book_count}
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    height: 38,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  pressed: {
    opacity: 0.8,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 12.5,
    color: colors.primary,
  },
  labelActive: {
    color: colors.white,
    fontFamily: fonts.semibold,
  },
  badge: {
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.backgroundDeep,
  },
  badgeActive: {
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  badgeText: {
    fontFamily: fonts.semibold,
    fontSize: 9.5,
    color: colors.secondary,
  },
  badgeTextActive: {
    color: colors.white,
  },
});
