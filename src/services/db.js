import { db } from '../firebase';
import { collection, addDoc, getDocs, query, where, updateDoc, doc, serverTimestamp, orderBy, getCountFromServer } from 'firebase/firestore';

export const dbService = {
  // --- MEDICINES ---

  async addMedicine(data) {
    const medicinesRef = collection(db, 'medicines');
    return await addDoc(medicinesRef, {
      ...data,
      status: 'available',
      createdAt: serverTimestamp()
    });
  },

  async getAvailableMedicines() {
    const q = query(
      collection(db, 'medicines'),
      where('status', '==', 'available')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async getUserListings(userId) {
    const q = query(collection(db, 'medicines'), where('donorId', '==', userId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  // --- REQUESTS ---

  async createRequest(data) {
    const requestsRef = collection(db, 'requests');
    return await addDoc(requestsRef, {
      ...data,
      status: 'pending',
      createdAt: serverTimestamp()
    });
  },

  async getUserRequests(userId) {
    const q = query(collection(db, 'requests'), where('requesterId', '==', userId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async getRequestsForDonor(donorId) {
    const q = query(collection(db, 'requests'), where('donorId', '==', donorId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async updateRequestStatus(requestId, newStatus) {
    const requestRef = doc(db, 'requests', requestId);
    await updateDoc(requestRef, { status: newStatus });
  },

  // --- STATS ---
  async getTotalMedicinesCount() {
    try {
      const coll = collection(db, 'medicines');
      const snapshot = await getCountFromServer(coll);
      return snapshot.data().count;
    } catch (error) {
      console.error("Failed to get medicines count", error);
      return 0;
    }
  },

  async getFulfilledRequestsCount() {
    try {
      const q = query(collection(db, 'requests'), where('status', '==', 'fulfilled'));
      const snapshot = await getCountFromServer(q);
      return snapshot.data().count;
    } catch (error) {
      console.error("Failed to get fulfilled requests count", error);
      return 0;
    }
  },

  // --- USER PROFILE ---
  async updateUserProfile(userId, data) {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, data);
  },

  async getUserMedicinesCount(userId) {
    try {
      const q = query(collection(db, 'medicines'), where('donorId', '==', userId));
      const snapshot = await getCountFromServer(q);
      return snapshot.data().count;
    } catch (error) {
      console.error("Failed to get user medicines count", error);
      return 0;
    }
  },

  async getUserFulfilledRequestsCount(userId) {
    try {
      const q = query(collection(db, 'requests'), where('donorId', '==', userId), where('status', '==', 'fulfilled'));
      const snapshot = await getCountFromServer(q);
      return snapshot.data().count;
    } catch (error) {
      console.error("Failed to get user fulfilled requests count", error);
      return 0;
    }
  },

  // --- NGOs ---
  async getVerifiedNGOs() {
    try {
      const q = query(collection(db, 'users'), where('isVerifiedNGO', '==', true));
      const snapshot = await getDocs(q);
      return snapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(ngo => typeof ngo.lat === 'number' && typeof ngo.lng === 'number');
    } catch (error) {
      console.error("Failed to fetch NGOs", error);
      return [];
    }
  }
};
