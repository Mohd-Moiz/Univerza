import { Product } from '../../domain/entities/Product';
import { getFirestore, collection, getDocs, doc, getDoc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { app } from '../firebase/firebase';

const db = getFirestore(app);
const productsCol = collection(db, 'products');

export const productRepository = {
  getAll: async (): Promise<Product[]> => {
    const snapshot = await getDocs(productsCol);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
  },
  getById: async (id: string): Promise<Product | undefined> => {
    const docRef = doc(db, 'products', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? ({ id: docSnap.id, ...docSnap.data() } as Product) : undefined;
  },
  create: async (product: Product): Promise<void> => {
    const docRef = doc(db, 'products', product.id);
    await setDoc(docRef, product);
  },
  update: async (id: string, updated: Partial<Product>): Promise<void> => {
    const docRef = doc(db, 'products', id);
    await updateDoc(docRef, updated);
  },
  delete: async (id: string): Promise<void> => {
    const docRef = doc(db, 'products', id);
    await deleteDoc(docRef);
  },
};
