import { StyleSheet, Pressable, ScrollView } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

const PEOPLE = ["Enes", "Ismail", "Melih", "Muzaffer", "Bunyamin", "any"] as const;
export type Person = typeof PEOPLE[number];

type PersonSelectorProps = {
  selectedPerson: Person | null;
  onSelectPerson: (person: Person) => void;
};

export function PersonSelector({ selectedPerson, onSelectPerson }: PersonSelectorProps) {
  // @ts-ignore
  return (
    <ScrollView style={styles.scrollView}>
      <ThemedView style={styles.container}>
        {PEOPLE.map((person) => (
          <Pressable
            key={person}
            style={({ pressed }) => [
              styles.button,
              selectedPerson === person && styles.selectedButton,
              pressed && styles.pressed,
            ]}
            onPress={() => onSelectPerson(person)}>
            <ThemedText style={[
              styles.buttonText,
              selectedPerson === person ? styles.selectedText : undefined
            ].filter(Boolean)}>
              {person}
            </ThemedText>
          </Pressable>
        ))}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  container: {
    padding: 16,
    gap: 12,
  },
  button: {
    backgroundColor: '#f0f0f0',
    padding: 20,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  selectedButton: {
    backgroundColor: '#A1CEDC',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  selectedText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.7,
  },
});
