import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { collection, addDoc, deleteDoc, doc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '@/firebase/config';

export type GroceryItem = {
  id: string;
  name: string;
  addedBy: string;
  createdAt: Date;
};

type GroceryContextType = {
  groceries: GroceryItem[];
  addGrocery: (name: string, addedBy: string) => Promise<void>;
  deleteGrocery: (id: string) => Promise<void>;
  isLoading: boolean;
};

const GroceryContext = createContext<GroceryContextType | undefined>(undefined);

export function GroceryProvider({ children }: { children: ReactNode }) {
  const [groceries, setGroceries] = useState<GroceryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const groceriesRef = collection(db, 'groceries');
    const q = query(groceriesRef, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const groceriesList: GroceryItem[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        groceriesList.push({
          id: doc.id,
          name: data.name,
          addedBy: data.addedBy,
          createdAt: data.createdAt.toDate(),
        });
      });
      setGroceries(groceriesList);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const addGrocery = async (name: string, addedBy: string) => {
    try {
      await addDoc(collection(db, 'groceries'), {
        name,
        addedBy,
        createdAt: new Date(),
      });
    } catch (error) {
      console.error('Error adding grocery:', error);
    }
  };

  const deleteGrocery = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'groceries', id));
    } catch (error) {
      console.error('Error deleting grocery:', error);
    }
  };

  return (
    <GroceryContext.Provider value={{ groceries, addGrocery, deleteGrocery, isLoading }}>
      {children}
    </GroceryContext.Provider>
  );
}

export function useGroceries() {
  const context = useContext(GroceryContext);
  if (context === undefined) {
    throw new Error('useGroceries must be used within a GroceryProvider');
  }
  return context;
}
