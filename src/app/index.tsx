import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Modal,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { BookCard } from '../components/BookCard';
import { CategoryChips } from '../components/CategoryChips';
import { StatBar } from '../components/StatBar';
import { useBooks } from '../hooks/useBooks';
import { Book } from '../types/book';

export default function HomeScreen() {
  const {
    books,
    filteredBooks,
    categories,
    stats,
    source,
    loading,
    refreshing,
    error,
    searchQuery,
    setSearchQuery,
    onlyAvailable,
    setOnlyAvailable,
    selectedCategory,
    setSelectedCategory,
    sortMode,
    setSortMode,
    reload,
    pullRefresh,
    resetFilters,
  } = useBooks();

  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const cycleSortMode = () => {
    if (sortMode === 'TITLE_ASC') setSortMode('TITLE_DESC');
    else if (sortMode === 'TITLE_DESC') setSortMode('AVAILABLE_FIRST');
    else setSortMode('TITLE_ASC');
  };

  const sortLabel =
    sortMode === 'TITLE_ASC'
      ? 'А → Я'
      : sortMode === 'TITLE_DESC'
      ? 'Я → А'
      : 'Бэлэн эхэнд';

  const sourceColor =
    source === 'SERVER'
      ? { bg: '#DCFCE7', text: '#166534', border: '#86EFAC' }
      : source === 'CACHE'
      ? { bg: '#FEF3C7', text: '#92400E', border: '#FCD34D' }
      : { bg: '#FEE2E2', text: '#991B1B', border: '#FCA5A5' };

  const renderEmptyState = () => {
    if (loading) return null;

    if (source === 'NONE' && error) {
      return (
        <View style={styles.centerBox}>
          <Text style={styles.emptyEmoji}>⚠️</Text>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={reload}>
            <Text style={styles.retryText}>Дахин оролдох</Text>
          </TouchableOpacity>
        </View>
      );
    }

    if (books.length === 0) {
      return (
        <View style={styles.centerBox}>
          <Text style={styles.emptyEmoji}>📭</Text>
          <Text style={styles.emptyTitle}>Номын жагсаалт хоосон байна</Text>
          <Text style={styles.emptySub}>Серверээс одоогоор ном ирээгүй байна.</Text>
        </View>
      );
    }

    return (
      <View style={styles.centerBox}>
        <Text style={styles.emptyEmoji}>🔍</Text>
        <Text style={styles.emptyTitle}>Хайлтад тохирох ном байхгүй</Text>
        <TouchableOpacity style={styles.clearBtn} onPress={resetFilters}>
          <Text style={styles.clearBtnText}>Шүүлтүүр цэвэрлэх</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Толгой хэсэг */}
        <View style={styles.header}>
          <View>
            <Text style={styles.heading}>Номын сангийн каталог</Text>
            <Text style={styles.subHeading}>
              Харагдаж буй: {filteredBooks.length} / {books.length}
            </Text>
          </View>
          <View
            style={[
              styles.sourceBadge,
              { backgroundColor: sourceColor.bg, borderColor: sourceColor.border },
            ]}
          >
            <Text style={[styles.sourceText, { color: sourceColor.text }]}>
              {source}
            </Text>
          </View>
        </View>

        {/* Кэшийн анхааруулга */}
        {source === 'CACHE' && error && (
          <View style={styles.warningBanner}>
            <Text style={styles.warningText}>{error}</Text>
          </View>
        )}

        {/* Статистик */}
        <StatBar
          total={stats.total}
          available={stats.available}
          unavailable={stats.unavailable}
        />

        {/* Хайлт */}
        <View style={styles.searchRow}>
          <Text style={styles.searchIcon}>🔎</Text>
          <TextInput
            style={styles.input}
            placeholder="Номын нэрээр хайх..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              style={styles.clearIcon}
            >
              <Text style={styles.clearIconText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Ангиллын товчнууд */}
        {categories.length > 1 && (
          <CategoryChips
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
        )}

        {/* Шүүлтүүр ба Удирдлага */}
        <View style={styles.controlsRow}>
          <View style={styles.switchWrap}>
            <Switch
              value={onlyAvailable}
              onValueChange={setOnlyAvailable}
              trackColor={{ false: '#CBD5E1', true: '#93C5FD' }}
              thumbColor={onlyAvailable ? '#2563EB' : '#F8FAFC'}
            />
            <Text style={styles.switchLabel}>Боломжтой</Text>
          </View>

          <View style={styles.rightControls}>
            <TouchableOpacity style={styles.sortBtn} onPress={cycleSortMode}>
              <Text style={styles.sortText}>{sortLabel}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.reloadBtn}
              onPress={reload}
              disabled={loading}
            >
              <Text style={styles.reloadText}>Шинэчлэх</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Номын жагсаалт */}
        {loading ? (
          <View style={styles.centerBox}>
            <ActivityIndicator size="large" color="#2563EB" />
            <Text style={styles.loadingText}>Өгөгдөл татаж байна...</Text>
          </View>
        ) : (
          <FlatList
            data={filteredBooks}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <BookCard book={item} onPress={setSelectedBook} />
            )}
            ListEmptyComponent={renderEmptyState}
            contentContainerStyle={{ paddingBottom: 28, flexGrow: 1 }}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={pullRefresh} />
            }
          />
        )}
      </View>

      {/* Дэлгэрэнгүй харах Modal */}
      <Modal
        visible={!!selectedBook}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedBook(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{selectedBook?.title}</Text>
            <View style={styles.modalDivider} />
            <Text style={styles.modalMeta}>
              Ангилал: <Text style={styles.modalBold}>{selectedBook?.category}</Text>
            </Text>
            <Text style={styles.modalMeta}>
              Номын код: <Text style={styles.modalBold}>#{selectedBook?.id}</Text>
            </Text>
            <Text style={styles.modalMeta}>
              Төлөв:{' '}
              <Text
                style={[
                  styles.modalBold,
                  { color: selectedBook?.available ? '#059669' : '#DC2626' },
                ]}
              >
                {selectedBook?.available ? 'Одоогоор боломжтой' : 'Түр авсан байна'}
              </Text>
            </Text>

            <TouchableOpacity
              style={styles.modalCloseBtn}
              onPress={() => setSelectedBook(null)}
            >
              <Text style={styles.modalCloseText}>Хаах</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  content: { flex: 1, paddingHorizontal: 16, paddingTop: 48 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  heading: { fontSize: 22, fontWeight: '800', color: '#0F172A' },
  subHeading: { fontSize: 12, color: '#64748B', fontWeight: '600', marginTop: 2 },
  sourceBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    borderWidth: 1,
  },
  sourceText: { fontWeight: '800', fontSize: 11, letterSpacing: 0.4 },
  warningBanner: {
    backgroundColor: '#FEF3C7',
    padding: 10,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  warningText: { color: '#92400E', fontSize: 13, fontWeight: '600' },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 12,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#0F172A',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  searchIcon: { fontSize: 15, marginRight: 8 },
  input: {
    flex: 1,
    paddingVertical: 11,
    fontSize: 15,
    color: '#0F172A',
  },
  clearIcon: { padding: 4 },
  clearIconText: { color: '#64748B', fontWeight: '700', fontSize: 15 },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  switchWrap: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  switchLabel: { fontSize: 14, color: '#334155', fontWeight: '600' },
  rightControls: { flexDirection: 'row', gap: 8 },
  sortBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 10,
  },
  sortText: { fontSize: 12, fontWeight: '700', color: '#334155' },
  reloadBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 10,
  },
  reloadText: { color: '#FFFFFF', fontWeight: '700', fontSize: 12 },
  centerBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyEmoji: { fontSize: 36, marginBottom: 8 },
  loadingText: { marginTop: 10, color: '#475569', fontWeight: '500' },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: '#334155' },
  emptySub: { fontSize: 13, color: '#64748B', marginTop: 4 },
  errorText: { fontSize: 14, color: '#DC2626', textAlign: 'center', marginBottom: 12 },
  retryBtn: { backgroundColor: '#DC2626', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10 },
  retryText: { color: '#FFFFFF', fontWeight: '700' },
  clearBtn: { marginTop: 12, backgroundColor: '#E2E8F0', paddingHorizontal: 16, paddingVertical: 9, borderRadius: 10 },
  clearBtnText: { color: '#1E293B', fontWeight: '700' },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
  },
  modalTitle: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  modalDivider: { height: 1, backgroundColor: '#E2E8F0', marginVertical: 12 },
  modalMeta: { fontSize: 15, color: '#475569', marginBottom: 8 },
  modalBold: { color: '#0F172A', fontWeight: '700' },
  modalCloseBtn: {
    marginTop: 16,
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalCloseText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
});