import { StyleSheet, Text, View } from 'react-native';

interface StatBarProps {
  total: number;
  available: number;
  unavailable: number;
}

export function StatBar({ total, available, unavailable }: StatBarProps) {
  return (
    <View style={styles.row}>
      <View style={[styles.box, styles.totalBox]}>
        <Text style={[styles.num, { color: '#FFFFFF' }]}>{total}</Text>
        <Text style={[styles.label, { color: '#CBD5E1' }]}>Нийт ном</Text>
      </View>

      <View style={[styles.box, styles.availableBox]}>
        <Text style={[styles.num, { color: '#059669' }]}>{available}</Text>
        <Text style={[styles.label, { color: '#065F46' }]}>Боломжтой</Text>
      </View>

      <View style={[styles.box, styles.unavailableBox]}>
        <Text style={[styles.num, { color: '#DC2626' }]}>{unavailable}</Text>
        <Text style={[styles.label, { color: '#991B1B' }]}>Авсан</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  box: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalBox: {
    backgroundColor: '#0F172A',
    elevation: 2,
    shadowColor: '#0F172A',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  availableBox: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  unavailableBox: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  num: {
    fontSize: 22,
    fontWeight: '800',
  },
  label: {
    fontSize: 11,
    marginTop: 2,
    fontWeight: '600',
  },
});