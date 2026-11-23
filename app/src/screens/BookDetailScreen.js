import React from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import BookCover from '../components/BookCover';
import Rating from '../components/Rating';
import Button from '../components/Button';
import { ErrorState, LoadingState } from '../components/StateViews';
import useApiData from '../hooks/useApiData';
import { bookApi, getErrorMessage } from '../services/api';
import { useFavorites } from '../context/FavoritesContext';
import { getCategoryStyle } from '../constants/categories';
import { colors, fonts, gradients, radius, shadow, spacing } from '../theme';

function InfoItem({ label, value }) {
  return (
    <View style={styles.infoItem}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text numberOfLines={2} style={styles.infoValue}>
        {value || '-'}
      </Text>
    </View>
  );
}

export default function BookDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const bookId = route.params?.bookId;

  const { data, loading, error, retry } = useApiData(
    () => bookApi.getById(bookId),
    [bookId]
  );

  const book = data?.data || null;

  const { isFavorite, toggleFavorite, pendingIds } = useFavorites();
  const favorite = book ? isFavorite(book.id) : false;
  const pending = book ? pendingIds.includes(Number(book.id)) : false;

  const handleToggleFavorite = async () => {
    if (!book) return;
    const result = await toggleFavorite(book);
    if (!result.success && result.message) {
      Alert.alert('Gagal memperbarui favorit', result.message);
    }
  };

  const palette = getCategoryStyle(book?.category_name);

  return (
    <Screen>
      <ScreenHeader
        eyebrow="BOOKSHELF"
        title="Detail Buku"
        onBack={() => navigation.goBack()}
        right={
          book ? (
            <Pressable
              onPress={handleToggleFavorite}
              disabled={pending}
              style={[styles.headerAction, favorite && styles.headerActionActive]}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={favorite ? 'Hapus dari favorit' : 'Tambah ke favorit'}
            >
              {pending ? (
                <ActivityIndicator size="small" color={colors.accent} />
              ) : (
                <Ionicons
                  name={favorite ? 'heart' : 'heart-outline'}
                  size={20}
                  color={favorite ? '#E11D48' : colors.primary}
                />
              )}
            </Pressable>
          ) : null
        }
      />

      {loading && !book ? (
        <LoadingState label="Memuat detail buku..." style={styles.stateSpacing} />
      ) : error && !book ? (
        <ErrorState
          title="Buku tidak dapat dimuat"
          message={getErrorMessage(error)}
          onRetry={retry}
          style={styles.stateSpacing}
        />
      ) : book ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <LinearGradient colors={gradients.hero} style={styles.hero}>
            <View style={styles.coverShadow}>
              <BookCover
                uri={book.cover_url}
                title={book.title}
                width={154}
                height={224}
                radiusValue={radius.lg}
              />
            </View>

            <View style={[styles.categoryPill, { backgroundColor: palette.background }]}>
              <Ionicons name={palette.icon} size={13} color={palette.tint} />
              <Text style={[styles.categoryText, { color: palette.tint }]}>
                {book.category_name}
              </Text>
            </View>

            <Text style={styles.title}>{book.title}</Text>
            <Text style={styles.author}>oleh {book.author}</Text>

            <View style={styles.ratingRow}>
              <Rating value={book.rating} size={14} />
              <View style={styles.dot} />
              <Text style={styles.metaText}>{book.publication_year || '-'}</Text>
              <View style={styles.dot} />
              <Text style={styles.metaText}>
                {book.pages ? `${book.pages} halaman` : '-'}
              </Text>
            </View>
          </LinearGradient>

          <View style={styles.body}>
            <View style={styles.favoriteCard}>
              <View style={styles.favoriteInfo}>
                <Text style={styles.favoriteTitle}>
                  {favorite ? 'Tersimpan di favorit' : 'Simpan untuk dibaca nanti'}
                </Text>
                <Text style={styles.favoriteDescription}>
                  {favorite
                    ? 'Buku ini sudah ada di rak favoritmu.'
                    : 'Tambahkan buku ini ke rak favoritmu.'}
                </Text>
              </View>
              <Button
                label={favorite ? 'Hapus' : 'Favorit'}
                icon={favorite ? 'heart' : 'heart-outline'}
                variant={favorite ? 'soft' : 'primary'}
                size="sm"
                loading={pending}
                onPress={handleToggleFavorite}
              />
            </View>

            <Text style={styles.sectionLabel}>SINOPSIS</Text>
            <Text style={styles.description}>{book.description}</Text>

            <Text style={styles.sectionLabel}>INFORMASI BUKU</Text>
            <View style={styles.infoGrid}>
              <InfoItem label="Penerbit" value={book.publisher} />
              <InfoItem label="Tahun Terbit" value={book.publication_year} />
              <InfoItem label="Jumlah Halaman" value={book.pages ? `${book.pages} halaman` : null} />
              <InfoItem label="ISBN" value={book.isbn} />
              <InfoItem label="Kategori" value={book.category_name} />
              <InfoItem label="Rating" value={`${Number(book.rating).toFixed(1)} / 5.0`} />
            </View>

            <View style={styles.note}>
              <Ionicons name="database-outline" size={15} color={colors.secondary} />
              <Text style={styles.noteText}>
                Status favorit disimpan di database melalui REST API BookShelf.
              </Text>
            </View>
          </View>
        </ScrollView>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: spacing.xxxl,
  },
  stateSpacing: {
    flex: 1,
  },
  headerAction: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  headerActionActive: {
    backgroundColor: '#FFF1F2',
    borderColor: '#FFE4E6',
  },
  hero: {
    alignItems: 'center',
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
    paddingHorizontal: spacing.xl,
  },
  coverShadow: {
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...shadow.cover,
    marginBottom: spacing.lg,
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radius.pill,
    marginBottom: spacing.sm,
  },
  categoryText: {
    fontFamily: fonts.semibold,
    fontSize: 11,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 24,
    lineHeight: 30,
    color: colors.primary,
    textAlign: 'center',
    marginBottom: 4,
    letterSpacing: -0.4,
  },
  author: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.secondary,
    marginBottom: spacing.md,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.muted,
  },
  metaText: {
    fontFamily: fonts.regular,
    fontSize: 11.5,
    color: colors.secondary,
  },
  body: {
    paddingHorizontal: spacing.xl,
  },
  favoriteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginTop: -spacing.md,
    marginBottom: spacing.xxl,
    ...shadow.card,
  },
  favoriteInfo: {
    flex: 1,
  },
  favoriteTitle: {
    fontFamily: fonts.semibold,
    fontSize: 13.5,
    color: colors.primary,
    marginBottom: 2,
    letterSpacing: -0.2,
  },
  favoriteDescription: {
    fontFamily: fonts.regular,
    fontSize: 11.5,
    lineHeight: 16,
    color: colors.secondary,
  },
  sectionLabel: {
    fontFamily: fonts.bold,
    fontSize: 10,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: colors.secondary,
    marginBottom: spacing.md,
  },
  description: {
    fontFamily: fonts.regular,
    fontSize: 13.5,
    lineHeight: 22,
    color: colors.primary,
    marginBottom: spacing.xxl,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.md,
  },
  infoItem: {
    width: '48%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    ...shadow.card,
  },
  infoLabel: {
    fontFamily: fonts.bold,
    fontSize: 9.5,
    color: colors.secondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  infoValue: {
    fontFamily: fonts.semibold,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.primary,
  },
  note: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: spacing.xxl,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  noteText: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
    color: colors.secondary,
  },
});
