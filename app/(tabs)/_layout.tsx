import { Tabs } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: '#333',
        },
        headerTintColor: '#fff',
        tabBarStyle: {
          backgroundColor: '#333',
        },
        tabBarActiveTintColor: '#A1CEDC',
        tabBarInactiveTintColor: '#fff',
      }}>
        <Tabs.Screen
            name="index"
            options={{
                title: 'Groceries',
                tabBarIcon: ({ color }) => <FontAwesome name="list" size={24} color={color} />,
            }}
        />
      <Tabs.Screen
        name="add"
        options={{
          title: 'Add Item',
          tabBarIcon: ({ color }) => <FontAwesome name="plus-circle" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
