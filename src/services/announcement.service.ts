import {addDoc, collection, getDocs, limit, query, where} from 'firebase/firestore';
import {db} from '../firebase/firebase';

export interface Announcement {
    id: string;
    groupId: string;
    senderId: string;
    senderName: string;
    title?: string;
    message: string;
    isFromAdmin: boolean;
    createdAt: Date;
    isRead?: boolean;
}

export const getAnnouncementsByGroupId = async (groupId: string): Promise<Announcement[]> => {
    try {
        const q = query(
            collection(db, 'announcements'),
            where('groupId', '==', groupId),
            limit(20)
        );

        const querySnapshot = await getDocs(q);
        const announcements = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate() || new Date()
        } as Announcement));

        // Client-side sorting by date
        return announcements.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    } catch (error) {
        console.error('Error fetching announcements:', error);
        return [];
    }
};

export const createAnnouncement = async (announcement: Omit<Announcement, 'id' | 'createdAt'>): Promise<string> => {
    try {
        const docRef = await addDoc(collection(db, 'announcements'), {
            ...announcement,
            createdAt: new Date()
        });
        return docRef.id;
    } catch (error) {
        console.error('Error creating announcement:', error);
        throw error;
    }
};

export const formatTimeAgo = (date: Date): string => {
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInMinutes < 60) {
        return `${diffInMinutes} dakika önce`;
    } else if (diffInHours < 24) {
        return `${diffInHours} saat önce`;
    } else {
        return `${diffInDays} gün önce`;
    }
};
