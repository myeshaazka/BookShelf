import React from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius, shadow } from '../theme';

export default function SearchBar({
  value,
  onChangeText,
  onSubmit,
  placeholder = 'Cari judul atau penulis...',
  style,
  autoFocus = false,
}) {
  return (
    <View style={[styles.container, style]}>
      <Ionicons name="search" size={18} color={colors.secondary} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        style={styles.input}
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
        autoFocus={autoFocus}
        selectionColor={colors.accent}
      />
      {value?.length > 0 ? (
        <Pressable
          onPress={() => onChangeText?.('')}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Hapus pencarian"
        >
          <Ionicons name="close-circle" size={18} color={colors.muted} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.xl,
    paddingHorizontal: 16,
    height: 48,
    ...shadow.card,
  },
  input: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 13.5,
    color: colors.primary,
    paddingVertical: 0,
  },
});
