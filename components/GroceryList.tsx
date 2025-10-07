import { StyleSheet, Pressable } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { Ionicons } from '@expo/vector-icons';

export type GroceryItem = {
  id: string;
  name: string;
  addedBy: string;
};

type GroceryListProps = {
  items: GroceryItem[];
  onDeleteItem: (id: string) => void;
};

export function GroceryList({ items, onDeleteItem }: GroceryListProps) {
  return (
    <ThemedView style={styles.container}>
      {items.length === 0 ? (
        <ThemedText style={styles.emptyText}>No items in the list</ThemedText>
      ) : (
        items.map((item, index) => (
          <ThemedView key={item.id} style={styles.item}>
            <ThemedText style={styles.itemNumber}>{index + 1}.</ThemedText>
            <ThemedView style={styles.itemContent}>
              <ThemedText style={styles.itemText}>{item.name}</ThemedText>
              <ThemedText style={styles.addedBy}>By: {item.addedBy}</ThemedText>
            </ThemedView>
            <Pressable
              onPress={() => onDeleteItem(item.id)}
              style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}>
              <Ionicons name="trash-outline" size={24} color="#ff4444" />
            </Pressable>
          </ThemedView>
        ))
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: '#333',
    // shadowColor: '#000',
    // shadowOffset: {
    //   width: 0,
    //   height: 1,
    // },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  itemNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 12,
    color: '#fff',
    width: 30,
  },
  itemContent: {
    width: '100%',
    justifyContent: 'space-between',
    flex: 1,
    flexDirection: 'row',
    padding: 5,
    paddingHorizontal: 12,
    borderRadius: 8,

  },
  itemText: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 4,
  },
  addedBy: {
    fontSize: 14,
    color: '#fff',
  },
  deleteButton: {
    padding: 8,
  },
  pressed: {
    opacity: 0.7,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#fff',
    marginTop: 24,
  },
});
