import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts } from '../theme';
import { formatRating } from '../utils/format';

export default function Rating({ value = 0, size = 13, showValue = true, style }) {
  const rating = Number(value) || 0;

  return (
    <View style={[styles.row, style]}>
      {[1, 2, 3, 4, 5].map((star) => {
        let name = 'star-outline';
        if (rating >= star - 0.25) name = 'star';
        else if (rating >= star - 0.75) name = 'star-half';
        return <Ionicons key={star} name={name} size={size} color={colors.star} />;
      })}
      {showValue ? <Text style={[styles.value, { fontSize: size - 1 }]}>{formatRating(rating)}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  value: {
    fontFamily: fonts.semibold,
    color: colors.primary,
    marginLeft: 5,
  },
});
