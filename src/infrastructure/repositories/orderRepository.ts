import { Order } from '../../domain/entities/Order';
import { getFirestore, collection, getDocs, doc, getDoc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { app } from '../firebase/firebase';

const db = getFirestore(app);
const ordersCol = collection(db, 'orders');

export const orderRepository = {
  getAll: async (): Promise<Order[]> => {
    const snapshot = await getDocs(ordersCol);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order));
  },
  getById: async (id: string): Promise<Order | undefined> => {
    const docRef = doc(db, 'orders', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? ({ id: docSnap.id, ...docSnap.data() } as Order) : undefined;
  },
  create: async (order: Order): Promise<void> => {
    const docRef = doc(db, 'orders', order.id);
    await setDoc(docRef, order);
  },
  update: async (id: string, updated: Partial<Order>): Promise<void> => {
    const docRef = doc(db, 'orders', id);
    await updateDoc(docRef, updated);
  },
  delete: async (id: string): Promise<void> => {
    const docRef = doc(db, 'orders', id);
    await deleteDoc(docRef);
  },
};
