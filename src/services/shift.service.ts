import {collection, getDocs, limit, query, where} from 'firebase/firestore';
import {db} from '../firebase/firebase';

export interface ShiftAssignment {
    id: string;
    userId: number;
    shiftId: number;
    groupId: number;
    date: string;
    status: 'assigned' | 'completed' | 'cancelled';
    isCompleted: boolean;
    completedAt?: Date;
    createdAt: Date;
}

export interface Shift {
    id: number;
    name: string;
    startHour: number;
    endHour: number;
    hourlyRate: number;
    baseParticipationFee: number;
    groupId: number;
    isActive: boolean;
}

export const getShiftAssignmentsByUserId = async (userId: number): Promise<ShiftAssignment[]> => {
    try {
        const q = query(
            collection(db, 'shiftAssignments'),
            where('userId', '==', userId),
            limit(20)
        );

        const querySnapshot = await getDocs(q);
        const assignments = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as ShiftAssignment));

        // Client-side sorting to avoid composite index requirement
        return assignments.sort((a, b) => {
            if (a.date && b.date) {
                return b.date.localeCompare(a.date);
            }
            return 0;
        });
    } catch (error) {
        console.error('Error fetching shift assignments:', error);
        return [];
    }
};

export const getShiftById = async (shiftId: number): Promise<Shift | null> => {
    try {
        const q = query(
            collection(db, 'shifts'),
            where('id', '==', shiftId)
        );

        const querySnapshot = await getDocs(q);
        if (querySnapshot.empty) return null;

        const doc = querySnapshot.docs[0];
        return {id: doc.id, ...doc.data()} as Shift;
    } catch (error) {
        console.error('Error fetching shift:', error);
        return null;
    }
};
