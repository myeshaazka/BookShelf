import React, { useCallback } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import BookRow from '../components/BookRow';
import { EmptyState, ErrorState, LoadingState } from '../components/StateViews';
import useApiData from '../hooks/useApiData';
import { bookApi, categoryApi, getErrorMessage } from '../services/api';
import { getCategoryStyle } from '../constants/categories';
import { colors, fonts, radius, shadow, spacing } from '../theme';

export default function CategoryBooksScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { categoryId, categoryName = 'Kategori' } = route.params || {};

  const fetchCategory = useCallback(async () => {
    const [category, books] = await Promise.all([
      categoryApi.getById(categoryId),
      bookApi.getAll({ category: categoryId, sort: 'popular', limit: 100 }),
    ]);

    return {
      category: category.data,
      books: books.data || [],
      total: books.meta?.total ?? (books.data || []).length,
    };
  }, [categoryId]);

  const { data, loading, error, retry, refresh, refreshing } = useApiData(fetchCategory, [categoryId]);

  const category = data?.category;
  const displayName = category?.name || categoryName;
  const palette = getCategoryStyle(displayName);
  const books = data?.books || [];

  const renderEmpty = () => {
    if (loading) return <LoadingState label="Memuat buku kategori..." />;
    if (error) return <ErrorState message={getErrorMessage(error)} onRetry={retry} />;
    return (
      <EmptyState
        icon="book-outline"
        title="Belum ada buku"
        message={`Belum ada buku pada kategori ${displayName}.`}
      />
    );
  };

  return (
    <Screen>
      <ScreenHeader
        eyebrow="KATEGORI"
        title={displayName}
        onBack={() => navigation.goBack()}
      />

      <FlatList
        data={books}
        keyExtractor={(item) => `category-book-${item.id}`}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <View style={[styles.banner, { backgroundColor: palette.background }]}>
            <View style={styles.bannerIcon}>
              <Ionicons name={palette.icon} size={22} color={palette.tint} />
            </View>
            <View style={styles.bannerText}>
              <Text style={styles.bannerTitle}>{displayName}</Text>
              <Text numberOfLines={3} style={styles.bannerDescription}>
                {category?.description || 'Koleksi buku pilihan pada kategori ini.'}
              </Text>
              <Text style={[styles.bannerCount, { color: palette.tint }]}>
                {data?.total ?? 0} buku
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={renderEmpty}
        renderItem={({ item }) => (
          <BookRow
            book={item}
            onPress={() => navigation.navigate('BookDetail', { bookId: item.id })}
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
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
    paddingBottom: spacing.xxxl,
    flexGrow: 1,
  },
  banner: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.xl,
    marginBottom: spacing.xl,
    ...shadow.card,
  },
  bannerIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    fontFamily: fonts.bold,
    fontSize: 18,
    color: colors.primary,
    marginBottom: 2,
    letterSpacing: -0.2,
  },
  bannerDescription: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.secondary,
  },
  bannerCount: {
    fontFamily: fonts.semibold,
    fontSize: 11.5,
    marginTop: 6,
  },
  separator: {
    height: spacing.md,
  },
});
