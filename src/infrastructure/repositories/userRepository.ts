import { User } from '../../domain/entities/User';
import { getFirestore, collection, getDocs, doc, getDoc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { app } from '../firebase/firebase';

const db = getFirestore(app);
const usersCol = collection(db, 'users');

export const userRepository = {
  getAll: async (): Promise<User[]> => {
    const snapshot = await getDocs(usersCol);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
  },
  getById: async (id: string): Promise<User | undefined> => {
    const docRef = doc(db, 'users', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? ({ id: docSnap.id, ...docSnap.data() } as User) : undefined;
  },
  create: async (user: User): Promise<void> => {
    const docRef = doc(db, 'users', user.id);
    await setDoc(docRef, user);
  },
  update: async (id: string, updated: Partial<User>): Promise<void> => {
    const docRef = doc(db, 'users', id);
    await updateDoc(docRef, updated);
  },
  delete: async (id: string): Promise<void> => {
    const docRef = doc(db, 'users', id);
    await deleteDoc(docRef);
  },
};
