import { StyleSheet } from 'react-native';
import { ThemedView } from '../../components/themed-view';
import { ThemedText } from '../../components/themed-text';
import { GroceryList } from '../../components/GroceryList';
import { useGroceries } from '../../context/GroceryContext';

export default function GroceriesScreen() {
  const { groceries, deleteGrocery } = useGroceries();

  return (
    <ThemedView style={styles.container}>
      <GroceryList items={groceries} onDeleteItem={deleteGrocery} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
});
