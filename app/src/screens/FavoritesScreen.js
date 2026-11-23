import React from 'react';
import {
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Screen from '../components/Screen';
import BookRow from '../components/BookRow';
import { EmptyState, ErrorState, LoadingState } from '../components/StateViews';
import { useFavorites } from '../context/FavoritesContext';
import { getErrorMessage } from '../services/api';
import { colors, fonts, layout, radius, shadow, spacing } from '../theme';

export default function FavoritesScreen() {
  const navigation = useNavigation();
  const {
    favorites,
    loading,
    refreshing,
    error,
    toggleFavorite,
    refresh,
  } = useFavorites();

  const handleRemove = async (book) => {
    const result = await toggleFavorite(book);
    if (!result.success && result.message) {
      Alert.alert('Gagal memperbarui favorit', result.message);
    }
  };

  const renderEmpty = () => {
    if (loading) return <LoadingState label="Memuat buku favorit..." />;
    if (error) return <ErrorState message={getErrorMessage(error)} onRetry={refresh} />;
    return (
      <EmptyState
        icon="heart-outline"
        title="Belum ada buku favorit"
        message="Buka detail sebuah buku lalu tekan tombol favorit untuk menyimpannya di sini."
        actionLabel="Jelajahi Buku"
        onAction={() => navigation.navigate('Explore')}
      />
    );
  };

  return (
    <Screen>
      <FlatList
        data={favorites}
        keyExtractor={(item) => `favorite-${item.id}`}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.headerRow}>
              <View style={styles.headerText}>
                <Text style={styles.eyebrow}>KOLEKSI PRIBADI</Text>
                <Text style={styles.title}>Favorit</Text>
                <Text style={styles.subtitle}>
                  {favorites.length > 0
                    ? `${favorites.length} buku tersimpan di rak favoritmu.`
                    : 'Simpan buku untuk dibaca nanti.'}
                </Text>
              </View>
              <View style={styles.iconBadge}>
                <Ionicons name="heart" size={20} color="#E11D48" />
              </View>
            </View>

            {favorites.length > 0 ? (
              <View style={styles.hintRow}>
                <Ionicons name="information-circle-outline" size={14} color={colors.secondary} />
                <Text style={styles.hint}>Ketuk ikon hati untuk menghapus dari favorit.</Text>
              </View>
            ) : null}
          </View>
        }
        ListEmptyComponent={renderEmpty}
        renderItem={({ item }) => (
          <BookRow
            book={item}
            onPress={() => navigation.navigate('BookDetail', { bookId: item.id })}
            onAction={handleRemove}
            actionIcon="heart"
            actionColor="#E11D48"
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => refresh({ silent: true })}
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.lg,
  },
  headerText: {
    flex: 1,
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
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFF1F2',
    borderWidth: 1,
    borderColor: '#FFE4E6',
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.card,
  },
  hintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
  },
  hint: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.secondary,
  },
  separator: {
    height: spacing.lg,
  },
});
