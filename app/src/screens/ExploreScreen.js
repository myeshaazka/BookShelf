import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import Screen from '../components/Screen';
import SearchBar from '../components/SearchBar';
import CategoryChip from '../components/CategoryChip';
import BookCard from '../components/BookCard';
import { EmptyState, ErrorState, LoadingState } from '../components/StateViews';
import useApiData from '../hooks/useApiData';
import useDebouncedValue from '../hooks/useDebouncedValue';
import { bookApi, categoryApi, getErrorMessage } from '../services/api';
import { colors, fonts, layout, radius, spacing } from '../theme';

export default function ExploreScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { width: windowWidth } = useWindowDimensions();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const debouncedSearch = useDebouncedValue(search, 400);

  const categories = useApiData(() => categoryApi.getAll(), []);
  const categoryList = categories.data?.data || [];

  const books = useApiData(
    () =>
      bookApi.getAll({
        q: debouncedSearch.trim() || undefined,
        category: selectedCategory || undefined,
        sort: 'title',
        limit: 100,
      }),
    [debouncedSearch, selectedCategory]
  );

  const booksList = books.data?.data || [];
  const total = books.data?.meta?.total ?? booksList.length;
  const hasFilter = search.trim().length > 0 || Boolean(selectedCategory);

  useEffect(() => {
    const nonce = route.params?.nonce;
    if (!nonce) return;

    if (typeof route.params?.query === 'string') setSearch(route.params.query);
    if (route.params?.categoryId !== undefined) {
      setSelectedCategory(route.params.categoryId || null);
    }
  }, [route.params?.nonce, route.params?.query, route.params?.categoryId]);

  const isWeb = Platform.OS === 'web';
  const numColumns = !isWeb
    ? 2
    : windowWidth >= 1440
    ? 6
    : windowWidth >= 1100
    ? 5
    : windowWidth >= 840
    ? 4
    : windowWidth >= 600
    ? 3
    : 2;
  const columnGap = 16;
  const cardWidth = (windowWidth - spacing.xl * 2 - columnGap * (numColumns - 1)) / numColumns;

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory(null);
  };

  const handleRefresh = () => {
    books.refresh();
    categories.retry();
  };

  const listHeader = (
    <View style={styles.headerContainer}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>KATALOG BUKU</Text>
        <Text style={styles.title}>Jelajahi</Text>
        <Text style={styles.subtitle}>
          {categoryList.length > 0 ? `${categoryList.length} kategori` : 'Semua kategori'} ·{' '}
          {total} buku
        </Text>
      </View>

      <View style={styles.searchWrap}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          onSubmit={Keyboard.dismiss}
          placeholder="Cari judul atau penulis..."
        />
      </View>

      {categories.loading && categoryList.length === 0 ? (
        <View style={styles.chipsLoading}>
          <ActivityIndicator size="small" color={colors.accent} />
          <Text style={styles.chipsLoadingText}>Memuat kategori...</Text>
        </View>
      ) : categories.error && categoryList.length === 0 ? (
        <View style={styles.chipsError}>
          <Text style={styles.chipsErrorText}>Kategori gagal dimuat.</Text>
          <Pressable onPress={categories.retry} hitSlop={8}>
            <Text style={styles.chipsRetry}>Coba lagi</Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipsScroll}
          contentContainerStyle={styles.chipsContent}
        >
          <CategoryChip
            category={null}
            active={!selectedCategory}
            onPress={() => setSelectedCategory(null)}
          />
          {categoryList.map((category) => (
            <CategoryChip
              key={category.id}
              category={category}
              active={selectedCategory === category.id}
              onPress={() => setSelectedCategory(category.id)}
            />
          ))}
        </ScrollView>
      )}

      <View style={styles.resultRow}>
        <Text style={styles.resultText}>
          {books.loading && booksList.length === 0
            ? 'Mencari buku...'
            : hasFilter
            ? `Ditemukan ${booksList.length} buku`
            : `Menampilkan semua buku (${booksList.length})`}
        </Text>
        <View style={styles.resultRight}>
          {books.loading && booksList.length > 0 ? (
            <ActivityIndicator size="small" color={colors.accent} />
          ) : null}
          {hasFilter ? (
            <Pressable onPress={resetFilters} hitSlop={8}>
              <Text style={styles.resetText}>Reset filter</Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      {books.error && booksList.length > 0 ? (
        <View style={styles.banner}>
          <Ionicons name="alert-circle-outline" size={16} color={colors.danger} />
          <Text style={styles.bannerText}>Gagal memperbarui daftar buku.</Text>
          <Pressable onPress={books.retry} hitSlop={8}>
            <Text style={styles.bannerAction}>Coba</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );

  const renderEmpty = () => {
    if (books.loading) {
      return <LoadingState label="Mencari buku..." />;
    }

    if (books.error) {
      return (
        <ErrorState
          title="Gagal memuat katalog"
          message={getErrorMessage(books.error)}
          onRetry={books.retry}
        />
      );
    }

    if (hasFilter) {
      return (
        <EmptyState
          icon="search-outline"
          title="Buku tidak ditemukan"
          message="Coba cari kata kunci lain atau pilih kategori yang berbeda."
          actionLabel="Hapus Filter"
          onAction={resetFilters}
        />
      );
    }

    return (
      <EmptyState
        icon="book-outline"
        title="Belum ada buku"
        message="Database buku masih kosong. Tambahkan buku baru melalui REST API."
      />
    );
  };

  return (
    <Screen>
      <FlatList
        key={`explore-grid-${numColumns}`}
        data={booksList}
        keyExtractor={(item) => `explore-book-${item.id}`}
        numColumns={numColumns}
        columnWrapperStyle={styles.column}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={listHeader}
        ListEmptyComponent={renderEmpty}
        renderItem={({ item }) => (
          <BookCard
            book={item}
            width={cardWidth}
            coverHeight={cardWidth * 1.42}
            onPress={() => navigation.navigate('BookDetail', { bookId: item.id })}
            showFavorite
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={books.refreshing || categories.refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.accent}
            colors={[colors.accent]}
            progressBackgroundColor={colors.surface}
          />
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xs,
    paddingBottom: layout.tabBarSpace + 32,
    flexGrow: 1,
  },
  headerContainer: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
  },
  header: {
    paddingBottom: spacing.xl,
  },
  eyebrow: {
    fontFamily: fonts.bold,
    fontSize: 10,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: colors.secondary,
    marginBottom: 5,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 28,
    color: colors.primary,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 19,
    color: colors.secondary,
    marginTop: 4,
  },
  searchWrap: {
    marginBottom: spacing.lg,
  },
  chipsScroll: {
    marginHorizontal: -spacing.xl,
  },
  chipsContent: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xs,
    gap: spacing.md,
  },
  chipsLoading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: spacing.sm,
  },
  chipsLoadingText: {
    fontFamily: fonts.regular,
    fontSize: 12.5,
    color: colors.secondary,
  },
  chipsError: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: spacing.sm,
  },
  chipsErrorText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.danger,
  },
  chipsRetry: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    color: colors.accent,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xl,
    marginBottom: spacing.lg,
  },
  resultText: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.secondary,
  },
  resultRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  resetText: {
    fontFamily: fonts.semibold,
    fontSize: 12.5,
    color: colors.accent,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: radius.md,
    backgroundColor: colors.dangerSoft,
    borderWidth: 1,
    borderColor: colors.dangerBorder,
    marginBottom: spacing.lg,
  },
  bannerText: {
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.dangerText,
  },
  bannerAction: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    color: colors.dangerText,
  },
  column: {
    gap: 16,
  },
  separator: {
    height: 22,
  },
});
