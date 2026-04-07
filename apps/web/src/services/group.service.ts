import {collection, doc, getDoc, getDocs, query, where} from 'firebase/firestore';
import {db} from '../firebase/firebase';
import type {Group} from '../types/group';

export interface GroupMember {
    id: string;
    groupId: string;
    userId: string;
    role: 'admin' | 'member';
    joinedAt: Date;
}

export const getActiveGroups = async (): Promise<Group[]> => {
    try {
        const q = query(
            collection(db, 'groups'),
            where('isActive', '==', true)
        );

        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({
            id: parseInt(doc.id), // Convert to number to match types/group.ts
            name: doc.data().name || '',
            city: doc.data().city || '',
            district: doc.data().district || '',
            hospital: doc.data().hospital || '',
            ownerUid: doc.data().ownerUid || '',
            settings: doc.data().settings || {
                totalFundAmount: 0,
                totalShiftHours: 0,
                globalShiftSettingId: 0
            },
            createdAt: doc.data().createdAt?.toDate() || new Date()
        } as Group));
    } catch (error) {
        console.error('Error fetching active groups:', error);
        return [];
    }
};

export const getGroupById = async (groupId: string): Promise<Group | null> => {
    try {
        const docRef = doc(db, 'groups', groupId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const data = docSnap.data();
            return {
                id: parseInt(docSnap.id), // Convert to number to match types/group.ts
                name: data.name || '',
                city: data.city || '',
                district: data.district || '',
                hospital: data.hospital || '',
                ownerUid: data.ownerUid || '',
                settings: data.settings || {
                    totalFundAmount: 0,
                    totalShiftHours: 0,
                    globalShiftSettingId: 0
                },
                createdAt: data.createdAt?.toDate() || new Date()
            } as Group;
        }

        return null;
    } catch (error) {
        console.error('Error fetching group:', error);
        return null;
    }
};

export const getGroupMemberCount = async (groupId: string): Promise<number> => {
    try {
        const q = query(
            collection(db, 'users'),
            where('groupId', '==', groupId)
        );

        const querySnapshot = await getDocs(q);
        return querySnapshot.size;
    } catch (error) {
        console.error('Error fetching group member count:', error);
        return 0;
    }
};
