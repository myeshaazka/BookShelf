import React from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Screen from '../components/Screen';
import CategoryCard from '../components/CategoryCard';
import { EmptyState, ErrorState, LoadingState } from '../components/StateViews';
import useApiData from '../hooks/useApiData';
import { categoryApi, getErrorMessage } from '../services/api';
import { colors, fonts, layout, spacing } from '../theme';

export default function CategoriesScreen() {
  const navigation = useNavigation();
  const { width: windowWidth } = useWindowDimensions();
  const { data, loading, error, retry, refresh, refreshing } = useApiData(
    () => categoryApi.getAll(),
    []
  );

  const categories = data?.data || [];
  const cardWidth = (windowWidth - spacing.xl * 2 - 14) / 2;

  const renderEmpty = () => {
    if (loading) return <LoadingState label="Memuat kategori..." />;
    if (error) return <ErrorState message={getErrorMessage(error)} onRetry={retry} />;
    return (
      <EmptyState
        icon="grid-outline"
        title="Belum ada kategori"
        message="Tambahkan kategori melalui REST API BookShelf."
      />
    );
  };

  return (
    <Screen>
      <FlatList
        data={categories}
        keyExtractor={(item) => `category-${item.id}`}
        numColumns={2}
        columnWrapperStyle={styles.column}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.eyebrow}>GENRE & TOPIK</Text>
            <Text style={styles.title}>Kategori</Text>
            <Text style={styles.subtitle}>
              Jelajahi koleksi BookShelf berdasarkan kategori favoritmu.
            </Text>
          </View>
        }
        ListEmptyComponent={renderEmpty}
        renderItem={({ item }) => (
          <CategoryCard
            category={item}
            width={cardWidth}
            onPress={() =>
              navigation.navigate('CategoryBooks', {
                categoryId: item.id,
                categoryName: item.name,
              })
            }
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
    paddingTop: spacing.xs,
    paddingBottom: layout.tabBarSpace + 32,
    flexGrow: 1,
  },
  header: {
    paddingTop: spacing.xl,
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
    maxWidth: 320,
  },
  column: {
    gap: 16,
  },
  separator: {
    height: 18,
  },
});
