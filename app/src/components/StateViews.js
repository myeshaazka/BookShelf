import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Button from './Button';
import { colors, fonts, radius, shadow, spacing } from '../theme';

export function LoadingState({ label = 'Memuat data...', style }) {
  return (
    <View style={[styles.centered, style]}>
      <ActivityIndicator size="large" color={colors.accent} />
      <Text style={styles.loadingLabel}>{label}</Text>
    </View>
  );
}

export function ErrorState({
  title = "Couldn't load data",
  message = 'Periksa koneksi internet dan pastikan backend BookShelf sedang berjalan.',
  onRetry,
  style,
}) {
  return (
    <View style={[styles.errorCard, style]}>
      <View style={styles.errorIconWrap}>
        <Ionicons name="alert-circle-outline" size={24} color={colors.danger} />
      </View>
      <View style={styles.errorContent}>
        <Text style={styles.errorTitle}>{title}</Text>
        <Text style={styles.errorMessage}>{message}</Text>
      </View>
      {onRetry ? (
        <Pressable
          onPress={onRetry}
          style={({ pressed }) => [styles.retryButton, pressed && styles.retryPressed]}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Retry"
        >
          <Text style={styles.retryText}>Retry</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function EmptyState({
  icon = 'book-outline',
  title = 'Belum ada data',
  message,
  actionLabel,
  onAction,
  style,
}) {
  return (
    <View style={[styles.centered, style]}>
      <View style={styles.emptyIconCircle}>
        <Ionicons name={icon} size={28} color={colors.accent} />
      </View>
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {actionLabel && onAction ? (
        <Button
          label={actionLabel}
          variant="primary"
          size="sm"
          onPress={onAction}
          style={styles.action}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxxl,
    paddingHorizontal: spacing.xl,
  },
  emptyIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  loadingLabel: {
    marginTop: spacing.md,
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.secondary,
  },
  title: {
    fontFamily: fonts.headingSemi,
    fontSize: 18,
    color: colors.primary,
    textAlign: 'center',
    marginBottom: spacing.xs,
    letterSpacing: -0.2,
  },
  message: {
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 20,
    color: colors.secondary,
    textAlign: 'center',
    maxWidth: 300,
  },
  action: {
    marginTop: spacing.lg,
  },
  errorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.dangerSoft,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.dangerBorder,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginHorizontal: spacing.xl,
    marginVertical: spacing.md,
    gap: spacing.md,
  },
  errorIconWrap: {
    alignSelf: 'flex-start',
    marginTop: 2,
  },
  errorContent: {
    flex: 1,
    gap: 2,
  },
  errorTitle: {
    fontFamily: fonts.bold,
    fontSize: 13.5,
    color: colors.dangerText,
    letterSpacing: -0.2,
  },
  errorMessage: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: '#B91C1C',
  },
  retryButton: {
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  retryPressed: {
    opacity: 0.6,
  },
  retryText: {
    fontFamily: fonts.bold,
    fontSize: 13.5,
    color: colors.dangerText,
  },
});
