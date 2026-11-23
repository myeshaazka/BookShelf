import React, { useState } from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../components/Screen';
import Button from '../components/Button';
import { APP_INFO } from '../constants/appInfo';
import { healthApi } from '../services/api';
import { colors, fonts, layout, radius, shadow, spacing } from '../theme';

export default function AboutScreen() {
  const [checking, setChecking] = useState(false);
  const [health, setHealth] = useState(null);

  const testConnection = async () => {
    setChecking(true);
    setHealth(null);

    try {
      const response = await healthApi.check();
      const database = response?.data?.database;
      setHealth({
        ok: true,
        message: database === 'connected' ? 'Server & Database Aktif' : 'Database belum siap',
      });
    } catch (error) {
      setHealth({ ok: false, message: 'Gagal terhubung ke backend' });
    } finally {
      setChecking(false);
    }
  };

  const openLink = (url) => {
    if (!url) return;
    const fullUrl = url.startsWith('http') ? url : `https://${url}`;
    Linking.openURL(fullUrl).catch(() => {});
  };

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Layar */}
        <View style={styles.screenHeader}>
          <Text style={styles.eyebrow}>INFORMASI SISTEM</Text>
          <Text style={styles.screenTitle}>Tentang Aplikasi</Text>
        </View>

        {/* 1. IDENTITAS APLIKASI */}
        <View style={styles.card}>
          <Text style={styles.cardEyebrow}>1. IDENTITAS APLIKASI</Text>

          <View style={styles.identityHeader}>
            <View style={styles.appLogoWrap}>
              <Ionicons name="book" size={28} color={colors.white} />
            </View>
            <View style={styles.identityTitleWrap}>
              <Text style={styles.appName}>{APP_INFO.name}</Text>
              <Text style={styles.appTagline}>{APP_INFO.tagline}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.descriptionLabel}>Fungsi & Tujuan Utama:</Text>
          <Text style={styles.descriptionText}>{APP_INFO.description}</Text>
        </View>

        {/* 2. VERSI APLIKASI */}
        <View style={styles.card}>
          <Text style={styles.cardEyebrow}>2. VERSI APLIKASI</Text>

          <View style={styles.row}>
            <View style={styles.rowLabelGroup}>
              <Ionicons name="git-branch-outline" size={17} color={colors.secondary} />
              <Text style={styles.rowLabel}>App Version</Text>
            </View>
            <View style={styles.versionPill}>
              <Text style={styles.versionText}>v{APP_INFO.version}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.rowLabelGroup}>
              <Ionicons name="build-outline" size={17} color={colors.secondary} />
              <Text style={styles.rowLabel}>Build Number</Text>
            </View>
            <Text style={styles.rowValue}>{APP_INFO.buildNumber}</Text>
          </View>

          <View style={[styles.row, styles.noBorder]}>
            <View style={styles.rowLabelGroup}>
              <Ionicons name="checkmark-circle-outline" size={17} color={colors.secondary} />
              <Text style={styles.rowLabel}>Status Rilis</Text>
            </View>
            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>{APP_INFO.releaseStatus}</Text>
            </View>
          </View>
        </View>

        {/* 3. INFORMASI PENGEMBANG (TANPA FOTO PROFIL) */}
        <View style={styles.card}>
          <Text style={styles.cardEyebrow}>3. INFORMASI PENGEMBANG</Text>

          <View style={styles.row}>
            <View style={styles.rowLabelGroup}>
              <Ionicons name="person-outline" size={17} color={colors.secondary} />
              <Text style={styles.rowLabel}>Nama</Text>
            </View>
            <Text style={styles.rowValueBold}>{APP_INFO.developer.name}</Text>
          </View>

          <View style={styles.row}>
            <View style={styles.rowLabelGroup}>
              <Ionicons name="card-outline" size={17} color={colors.secondary} />
              <Text style={styles.rowLabel}>NIM</Text>
            </View>
            <Text style={styles.rowValueBold}>{APP_INFO.developer.nim}</Text>
          </View>

          <View style={styles.row}>
            <View style={styles.rowLabelGroup}>
              <Ionicons name="people-outline" size={17} color={colors.secondary} />
              <Text style={styles.rowLabel}>Kelompok</Text>
            </View>
            <View style={styles.groupBadge}>
              <Text style={styles.groupText}>{APP_INFO.developer.group}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.rowLabelGroup}>
              <Ionicons name="school-outline" size={17} color={colors.secondary} />
              <Text style={styles.rowLabel}>Mata Kuliah</Text>
            </View>
            <Text style={styles.rowValue}>{APP_INFO.developer.course}</Text>
          </View>

          <Pressable
            onPress={() => openLink(APP_INFO.developer.github)}
            style={({ pressed }) => [styles.row, styles.noBorder, pressed && styles.pressed]}
          >
            <View style={styles.rowLabelGroup}>
              <Ionicons name="logo-github" size={17} color={colors.accent} />
              <Text style={[styles.rowLabel, { color: colors.accent }]}>Tautan Resmi</Text>
            </View>
            <View style={styles.linkGroup}>
              <Text style={styles.linkText}>{APP_INFO.developer.github}</Text>
              <Ionicons name="open-outline" size={13} color={colors.accent} />
            </View>
          </Pressable>
        </View>

        {/* 4. STATUS BACKEND & KONEKSI API */}
        <View style={styles.card}>
          <View style={styles.serverHeader}>
            <Text style={styles.cardEyebrow}>STATUS KONEKSI SERVER</Text>
            {health ? (
              <View style={[styles.healthBadge, health.ok ? styles.healthOk : styles.healthFail]}>
                <View
                  style={[
                    styles.healthDot,
                    { backgroundColor: health.ok ? colors.success : colors.danger },
                  ]}
                />
                <Text
                  style={[
                    styles.healthText,
                    { color: health.ok ? colors.successText : colors.dangerText },
                  ]}
                >
                  {health.message}
                </Text>
              </View>
            ) : null}
          </View>

          <Button
            label={checking ? 'Memeriksa...' : 'Uji Koneksi Backend'}
            icon="pulse-outline"
            variant="soft"
            size="sm"
            loading={checking}
            onPress={testConnection}
            style={styles.testBtn}
          />
        </View>

        <Text style={styles.footerNote}>
          © 2026 BookShelf · Praktikum Pemrograman Perangkat Bergerak
        </Text>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: layout.tabBarSpace + 24,
  },
  screenHeader: {
    marginBottom: spacing.xxl - 4,
    paddingTop: spacing.xs,
  },
  eyebrow: {
    fontFamily: fonts.bold,
    fontSize: 10.5,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: colors.secondary,
    marginBottom: 5,
  },
  screenTitle: {
    fontFamily: fonts.heading,
    fontSize: 28,
    color: colors.primary,
    letterSpacing: -0.5,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    marginBottom: spacing.xl + 2,
    ...shadow.card,
  },
  cardEyebrow: {
    fontFamily: fonts.bold,
    fontSize: 10.5,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: colors.secondary,
    marginBottom: spacing.lg,
  },
  identityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingBottom: 2,
  },
  appLogoWrap: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.accentButton,
  },
  identityTitleWrap: {
    flex: 1,
    gap: 2,
  },
  appName: {
    fontFamily: fonts.heading,
    fontSize: 21,
    color: colors.primary,
    letterSpacing: -0.3,
  },
  appTagline: {
    fontFamily: fonts.regular,
    fontSize: 12.5,
    color: colors.secondary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.borderSoft,
    marginVertical: spacing.lg,
  },
  descriptionLabel: {
    fontFamily: fonts.semibold,
    fontSize: 11.5,
    color: colors.primary,
    marginBottom: 6,
  },
  descriptionText: {
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 21,
    color: colors.secondary,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSoft,
  },
  noBorder: {
    borderBottomWidth: 0,
    paddingBottom: 2,
    paddingTop: 13,
  },
  rowLabelGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  rowLabel: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.secondary,
  },
  rowValue: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.primary,
    maxWidth: '55%',
    textAlign: 'right',
  },
  rowValueBold: {
    fontFamily: fonts.semibold,
    fontSize: 13.5,
    color: colors.primary,
    textAlign: 'right',
  },
  versionPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.backgroundDeep,
    borderWidth: 1,
    borderColor: colors.border,
  },
  versionText: {
    fontFamily: fonts.semibold,
    fontSize: 11,
    color: colors.primary,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.successSoft,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.success,
  },
  statusText: {
    fontFamily: fonts.semibold,
    fontSize: 11,
    color: colors.successText,
  },
  groupBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.accentSoft,
  },
  groupText: {
    fontFamily: fonts.semibold,
    fontSize: 11,
    color: colors.accent,
  },
  linkGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  linkText: {
    fontFamily: fonts.medium,
    fontSize: 12.5,
    color: colors.accent,
  },
  pressed: {
    opacity: 0.75,
  },
  serverHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  healthBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  healthOk: {
    backgroundColor: colors.successSoft,
  },
  healthFail: {
    backgroundColor: colors.dangerSoft,
  },
  healthDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  healthText: {
    fontFamily: fonts.semibold,
    fontSize: 10.5,
  },
  testBtn: {
    marginTop: spacing.md,
    alignSelf: 'flex-start',
  },
  footerNote: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.muted,
    textAlign: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
});
