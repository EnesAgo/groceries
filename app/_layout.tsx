import { Slot } from 'expo-router';
import {GroceryProvider} from "@/context/GroceryContext";

export default function Layout() {
  return (
    <GroceryProvider>
      <Slot />
    </GroceryProvider>
  );
}
