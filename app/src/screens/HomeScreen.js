import React, { useCallback, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Screen from '../components/Screen';
import SearchBar from '../components/SearchBar';
import BookCard from '../components/BookCard';
import BookCover from '../components/BookCover';
import BookRow from '../components/BookRow';
import SectionHeader from '../components/SectionHeader';
import { ErrorState, LoadingState } from '../components/StateViews';
import useApiData from '../hooks/useApiData';
import { bookApi, getErrorMessage } from '../services/api';
import { colors, fonts, layout, radius, shadow, spacing } from '../theme';
import { formatRating } from '../utils/format';

function PopularCard({ book, index, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.popularCard, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`Buku populer ${book.title}`}
    >
      <Text style={styles.rank}>{String(index + 1).padStart(2, '0')}</Text>
      <BookCover uri={book.cover_url} title={book.title} width={50} height={74} radiusValue={radius.sm} />
      <View style={styles.popularInfo}>
        <Text numberOfLines={2} style={styles.popularTitle}>
          {book.title}
        </Text>
        <Text numberOfLines={1} style={styles.popularAuthor}>
          {book.author}
        </Text>
        <View style={styles.popularMeta}>
          <Ionicons name="star" size={12} color={colors.star} />
          <Text style={styles.popularRating}>{formatRating(book.rating)}</Text>
          <Text numberOfLines={1} style={styles.popularCategory}>
            · {book.category_name}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

function RailEmpty({ message }) {
  return (
    <View style={styles.railEmpty}>
      <Ionicons name="book-outline" size={20} color={colors.muted} />
      <Text style={styles.railEmptyText}>{message}</Text>
    </View>
  );
}

export default function HomeScreen() {
  const navigation = useNavigation();
  const [search, setSearch] = useState('');

  const fetchHome = useCallback(async () => {
    const [featured, popular, recommended] = await Promise.all([
      bookApi.getAll({ featured: true, sort: 'popular', limit: 8 }),
      bookApi.getAll({ sort: 'popular', limit: 6 }),
      bookApi.getAll({ sort: 'rating', limit: 5 }),
    ]);

    return {
      featured: featured.data || [],
      popular: popular.data || [],
      recommended: recommended.data || [],
    };
  }, []);

  const { data, loading, error, retry, refresh, refreshing } = useApiData(fetchHome, []);

  const openBook = (book) => navigation.navigate('BookDetail', { bookId: book.id });

  const openExplore = () => {
    navigation.navigate('Explore', { query: '', categoryId: null, nonce: Date.now() });
  };

  const handleSearch = () => {
    navigation.navigate('Explore', { query: search.trim(), categoryId: null, nonce: Date.now() });
  };

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor={colors.accent}
            colors={[colors.accent]}
            progressBackgroundColor={colors.surface}
          />
        }
      >
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.brand}>BookShelf</Text>
            <Text style={styles.tagline}>Temukan cerita berikutnya untuk dibaca.</Text>
          </View>
          <Pressable
            onPress={() => navigation.navigate('About')}
            style={({ pressed }) => [styles.settingsBtn, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel="Tentang & Pengaturan"
          >
            <Ionicons name="settings-sharp" size={20} color={colors.white} />
          </Pressable>
        </View>

        <SearchBar
          value={search}
          onChangeText={setSearch}
          onSubmit={handleSearch}
          placeholder="Cari judul atau penulis..."
          style={styles.search}
        />

        {error && data ? (
          <View style={styles.errorBanner}>
            <Ionicons name="alert-circle-outline" size={20} color={colors.danger} />
            <View style={styles.bannerContent}>
              <Text style={styles.bannerTitle}>Gagal memperbarui data</Text>
              <Text style={styles.bannerText}>{getErrorMessage(error)}</Text>
            </View>
            <Pressable onPress={retry} hitSlop={8} style={styles.retryBtn}>
              <Text style={styles.retryText}>Retry</Text>
            </Pressable>
          </View>
        ) : null}

        {loading && !data ? (
          <LoadingState label="Menyiapkan rak buku..." />
        ) : error && !data ? (
          <ErrorState message={getErrorMessage(error)} onRetry={retry} />
        ) : data ? (
          <>
            <View style={styles.section}>
              <SectionHeader
                title="Featured Books"
                subtitle="Pilihan editor minggu ini"
                onAction={openExplore}
                style={styles.sectionHeader}
              />
              {data.featured.length > 0 ? (
                <FlatList
                  data={data.featured}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(item) => `featured-${item.id}`}
                  contentContainerStyle={styles.rail}
                  ItemSeparatorComponent={() => <View style={styles.railGap} />}
                  renderItem={({ item }) => (
                    <BookCard
                      book={item}
                      width={146}
                      coverHeight={206}
                      onPress={() => openBook(item)}
                    />
                  )}
                />
              ) : (
                <RailEmpty message="Belum ada buku unggulan." />
              )}
            </View>

            <View style={styles.section}>
              <SectionHeader
                title="Popular Books"
                subtitle="Paling banyak dibaca pembaca lain"
                onAction={openExplore}
                style={styles.sectionHeader}
              />
              {data.popular.length > 0 ? (
                <FlatList
                  data={data.popular}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(item) => `popular-${item.id}`}
                  contentContainerStyle={styles.rail}
                  ItemSeparatorComponent={() => <View style={styles.railGap} />}
                  renderItem={({ item, index }) => (
                    <PopularCard book={item} index={index} onPress={() => openBook(item)} />
                  )}
                />
              ) : (
                <RailEmpty message="Belum ada data buku populer." />
              )}
            </View>

            <View style={[styles.section, styles.lastSection]}>
              <SectionHeader
                title="Recommended for You"
                subtitle="Rating tertinggi dari pembaca"
                onAction={openExplore}
                style={styles.sectionHeader}
              />
              {data.recommended.length > 0 ? (
                data.recommended.map((book) => (
                  <BookRow
                    key={`recommended-${book.id}`}
                    book={book}
                    onPress={() => openBook(book)}
                    style={styles.recommendedRow}
                  />
                ))
              ) : (
                <RailEmpty message="Belum ada rekomendasi buku." />
              )}
            </View>

            <Text style={styles.footerNote}>
              Seluruh data katalog dimuat dari REST API BookShelf.
            </Text>
          </>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing.xs,
    paddingBottom: layout.tabBarSpace + 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
  },
  headerText: {
    flex: 1,
  },
  brand: {
    fontFamily: fonts.heading,
    fontSize: 28,
    color: colors.primary,
    letterSpacing: -0.6,
  },
  tagline: {
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 19,
    color: colors.secondary,
    marginTop: 4,
  },
  settingsBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    ...shadow.accentButton,
  },
  search: {
    marginHorizontal: spacing.xl,
    marginTop: spacing.xs,
    marginBottom: spacing.sm,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: spacing.xl,
    marginTop: spacing.lg,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: radius.lg,
    backgroundColor: colors.dangerSoft,
    borderWidth: 1,
    borderColor: colors.dangerBorder,
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    fontFamily: fonts.bold,
    fontSize: 13,
    color: colors.dangerText,
    letterSpacing: -0.2,
  },
  bannerText: {
    fontFamily: fonts.regular,
    fontSize: 11.5,
    lineHeight: 16,
    color: '#B91C1C',
    marginTop: 2,
  },
  retryBtn: {
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  retryText: {
    fontFamily: fonts.bold,
    fontSize: 13,
    color: colors.dangerText,
  },
  section: {
    marginTop: spacing.xxxl,
  },
  lastSection: {
    marginTop: spacing.xxxl,
  },
  sectionHeader: {
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.lg,
  },
  rail: {
    paddingHorizontal: spacing.xl,
  },
  railGap: {
    width: spacing.lg,
  },
  railEmpty: {
    marginHorizontal: spacing.xl,
    paddingVertical: spacing.xxl,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border,
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.surface,
  },
  railEmptyText: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.secondary,
  },
  popularCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    width: 275,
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
  rank: {
    fontFamily: fonts.bold,
    fontSize: 18,
    color: colors.muted,
    width: 26,
    textAlign: 'center',
  },
  popularInfo: {
    flex: 1,
    gap: 4,
  },
  popularTitle: {
    fontFamily: fonts.semibold,
    fontSize: 13.5,
    lineHeight: 18,
    color: colors.primary,
    letterSpacing: -0.2,
  },
  popularAuthor: {
    fontFamily: fonts.regular,
    fontSize: 11.5,
    color: colors.secondary,
  },
  popularMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 3,
  },
  popularRating: {
    fontFamily: fonts.semibold,
    fontSize: 11,
    color: colors.primary,
  },
  popularCategory: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.secondary,
  },
  recommendedRow: {
    marginBottom: spacing.lg,
    marginHorizontal: spacing.xl,
  },
  footerNote: {
    fontFamily: fonts.regular,
    fontSize: 11.5,
    lineHeight: 17,
    color: colors.muted,
    textAlign: 'center',
    marginTop: spacing.xxxl + 8,
    paddingHorizontal: spacing.xl,
  },
});
