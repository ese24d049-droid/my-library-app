import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Book } from '../types/book';

interface BookCardProps {
  book: Book;
  onPress: (book: Book) => void;
}

const CATEGORY_STYLES: Record<string, { bg: string; text: string; emoji: string }> = {
  Programming: { bg: '#EEF2FF', text: '#4338CA', emoji: '💻' },
  Mobile: { bg: '#ECFDF5', text: '#047857', emoji: '📱' },
  Network: { bg: '#FFF7ED', text: '#C2410C', emoji: '🌐' },
};

export function BookCard({ book, onPress }: BookCardProps) {
  const catStyle = CATEGORY_STYLES[book.category] || {
    bg: '#F1F5F9',
    text: '#334155',
    emoji: '📘',
  };

  return (
    <TouchableOpacity
      activeOpacity={0.82}
      onPress={() => onPress(book)}
      style={styles.card}
    >
      <View style={[styles.coverBox, { backgroundColor: catStyle.bg }]}>
        <Text style={styles.emoji}>{catStyle.emoji}</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.topRow}>
          <Text style={styles.title} numberOfLines={2}>
            {book.title}
          </Text>
          <View
            style={[
              styles.statusPill,
              book.available ? styles.badgeAvailable : styles.badgeUnavailable,
            ]}
          >
            <View
              style={[
                styles.dot,
                { backgroundColor: book.available ? '#10B981' : '#EF4444' },
              ]}
            />
            <Text
              style={[
                styles.badgeText,
                book.available ? styles.textAvailable : styles.textUnavailable,
              ]}
            >
              {book.available ? 'Боломжтой' : 'Авсан'}
            </Text>
          </View>
        </View>

        <View style={styles.bottomRow}>
          <View style={[styles.catPill, { backgroundColor: catStyle.bg }]}>
            <Text style={[styles.catText, { color: catStyle.text }]}>
              {book.category}
            </Text>
          </View>
          <Text style={styles.idText}>ID: #{book.id}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 2,
    shadowColor: '#0F172A',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  coverBox: {
    width: 54,
    height: 62,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  emoji: {
    fontSize: 25,
  },
  body: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    flex: 1,
    lineHeight: 21,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  catPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  catText: {
    fontSize: 12,
    fontWeight: '700',
  },
  idText: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    gap: 5,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  badgeAvailable: {
    backgroundColor: '#ECFDF5',
  },
  badgeUnavailable: {
    backgroundColor: '#FEF2F2',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  textAvailable: {
    color: '#047857',
  },
  textUnavailable: {
    color: '#B91C1C',
  },
});