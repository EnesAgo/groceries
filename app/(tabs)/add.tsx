import { useState } from 'react';
import { StyleSheet, TextInput, Pressable, ActivityIndicator } from 'react-native';
import { ThemedView } from '../../components/themed-view';
import { ThemedText } from '../../components/themed-text';
import { PersonSelector, type Person } from '../../components/PersonSelector';
import { useGroceries } from '../../context/GroceryContext';
import { router } from 'expo-router';

export default function AddScreen() {
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [groceryName, setGroceryName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addGrocery } = useGroceries();

  const handleAddGrocery = async () => {
    if (!selectedPerson || !groceryName.trim() || isSubmitting) {
      return;
    }
    setIsSubmitting(true);
    try {
      await addGrocery(groceryName.trim(), selectedPerson);
      setGroceryName('');
      router.push('/list');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Who is adding?</ThemedText>
      <ThemedView style={styles.selectorContainer}>
        <PersonSelector
          selectedPerson={selectedPerson}
          onSelectPerson={setSelectedPerson}
        />
      </ThemedView>
      {selectedPerson && (
        <ThemedView style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={groceryName}
            onChangeText={setGroceryName}
            placeholder="Enter grocery item"
            placeholderTextColor="#666"
            editable={!isSubmitting}
          />
          <Pressable
            onPress={handleAddGrocery}
            disabled={isSubmitting}
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.pressed,
              isSubmitting && styles.disabled,
            ]}>
            {isSubmitting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <ThemedText style={styles.addButtonText}>Add</ThemedText>
            )}
          </Pressable>
        </ThemedView>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 16,
    color: '#fff',
  },
  selectorContainer: {
    flex: 1,
  },
  inputContainer: {
    padding: 16,
    gap: 12,
    backgroundColor: '#333',
    borderTopWidth: 1,
    borderTopColor: '#444',
  },
  input: {
    backgroundColor: '#444',
    padding: 16,
    borderRadius: 8,
    fontSize: 16,
    color: '#fff',
  },
  addButton: {
    backgroundColor: '#A1CEDC',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.5,
  },
});
