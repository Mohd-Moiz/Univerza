import { DeliveryPartner } from '../../domain/entities/DeliveryPartner';
import { getFirestore, collection, getDocs, doc, getDoc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { app } from '../firebase/firebase';

const db = getFirestore(app);
const partnersCol = collection(db, 'deliveryPartners');

export const deliveryPartnerRepository = {
  getAll: async (): Promise<DeliveryPartner[]> => {
    const snapshot = await getDocs(partnersCol);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as DeliveryPartner));
  },
  getById: async (id: string): Promise<DeliveryPartner | undefined> => {
    const docRef = doc(db, 'deliveryPartners', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? ({ id: docSnap.id, ...docSnap.data() } as DeliveryPartner) : undefined;
  },
  create: async (partner: DeliveryPartner): Promise<void> => {
    const docRef = doc(db, 'deliveryPartners', partner.id);
    await setDoc(docRef, partner);
  },
  update: async (id: string, updated: Partial<DeliveryPartner>): Promise<void> => {
    const docRef = doc(db, 'deliveryPartners', id);
    await updateDoc(docRef, updated);
  },
  delete: async (id: string): Promise<void> => {
    const docRef = doc(db, 'deliveryPartners', id);
    await deleteDoc(docRef);
  },
};
