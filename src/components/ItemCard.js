import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { getColorForLetter, formatDate, getProgressLabel } from '../utils/helpers';

export default function ItemCard({ item, onIncrement, onDecrement }) {
  const firstLetter = item.name ? item.name[0].toUpperCase() : '?';
  const avatarColor = getColorForLetter(firstLetter);
  const progressLabel = getProgressLabel(item.category);

  return (
    <View style={styles.card}>
      <View style={[styles.avatar, { backgroundColor: avatarColor }]}>
        <Text style={styles.avatarText}>{firstLetter}</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.category}>{item.category}</Text>
        <View style={styles.dateContainer}>
          <Text style={styles.dateLabel}>Started: </Text>
          <Text style={styles.dateValue}>{formatDate(item.createdAt)}</Text>
        </View>
        <View style={styles.dateContainer}>
          <Text style={styles.dateLabel}>Updated: </Text>
          <Text style={styles.dateValue}>{formatDate(item.lastUpdated)}</Text>
        </View>
        <View style={styles.progressContainer}>
          <Text style={styles.progressLabel}>{progressLabel}: </Text>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => onDecrement(item.id)}
          >
            <Text style={styles.buttonText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.progressValue}>{item.progress || 0}</Text>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => onIncrement(item.id)}
          >
            <Text style={styles.buttonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  category: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  dateContainer: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  dateLabel: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  dateValue: {
    fontSize: 12,
    color: '#4B5563',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  progressLabel: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
    marginRight: 8,
  },
  button: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
  },
  progressValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    minWidth: 32,
    textAlign: 'center',
  },
});