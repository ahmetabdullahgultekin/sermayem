import {collection, getDocs, limit, query, where} from 'firebase/firestore';
import {db} from '../firebase/firebase';

export interface Notification {
    id: string;
    userId: number;
    title: string;
    message: string;
    type: 'shift' | 'payment' | 'announcement' | 'group';
    isRead: boolean;
    createdAt: Date;
}

export interface MonthlyPayment {
    id: string;
    userId: number;
    groupId: number;
    month: string;
    totalShifts: number;
    totalHours: number;
    grossAmount: number;
    totalDeductions: number;
    netAmount: number;
    isPaid: boolean;
    paidAt?: Date;
    createdAt: Date;
}

export interface DailyCalculation {
    id: string;
    userId: number;
    groupId: number;
    date: string;
    shiftId: number;
    isShared: boolean;
    baseAmount: number;
    calculatedFund: number;
    deductionIds: number[];
    totalDeductions: number;
    netAmount: number;
    createdAt: Date;
}

export const getNotificationsByUserId = async (userId: number): Promise<Notification[]> => {
    try {
        const q = query(
            collection(db, 'notifications'),
            where('userId', '==', userId),
            limit(20)
        );

        const querySnapshot = await getDocs(q);
        const notifications = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate() || new Date()
        } as Notification));

        // Client-side sorting to avoid composite index requirement
        return notifications.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    } catch (error) {
        console.error('Error fetching notifications:', error);
        return [];
    }
};

export const getMonthlyPaymentsByUserId = async (userId: number): Promise<MonthlyPayment[]> => {
    try {
        const q = query(
            collection(db, 'monthlyPayments'),
            where('userId', '==', userId),
            limit(12)
        );

        const querySnapshot = await getDocs(q);
        const payments = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate() || new Date(),
            paidAt: doc.data().paidAt?.toDate()
        } as MonthlyPayment));

        // Client-side sorting by month to avoid composite index
        return payments.sort((a, b) => b.month.localeCompare(a.month));
    } catch (error) {
        console.error('Error fetching monthly payments:', error);
        return [];
    }
};

export const getDailyCalculationsByUserId = async (userId: number, limit_count = 30): Promise<DailyCalculation[]> => {
    try {
        const q = query(
            collection(db, 'dailyCalculations'),
            where('userId', '==', userId),
            orderBy('date', 'desc'),
            limit(limit_count)
        );

        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate() || new Date()
        } as DailyCalculation));
    } catch (error) {
        console.error('Error fetching daily calculations:', error);
        return [];
    }
};

export const getCurrentMonthStats = async (userId: number, groupId: number) => {
    try {
        const currentMonth = new Date().toISOString().slice(0, 7); // "2025-07"
        const currentDate = new Date().toISOString().slice(0, 10); // "2025-07-24"

        // Bu ay için ödeme kaydını getir
        const monthlyPaymentQuery = query(
            collection(db, 'monthlyPayments'),
            where('userId', '==', userId),
            where('month', '==', currentMonth)
        );

        const monthlyPaymentSnapshot = await getDocs(monthlyPaymentQuery);
        const monthlyPayment = monthlyPaymentSnapshot.docs[0]?.data() as MonthlyPayment;

        // Bu ay için günlük hesaplamaları getir - composite index'i önlemek için basit sorgu
        const dailyCalcsQuery = query(
            collection(db, 'dailyCalculations'),
            where('userId', '==', userId),
            limit(50)
        );

        const dailyCalcsSnapshot = await getDocs(dailyCalcsQuery);
        const allCalculations = dailyCalcsSnapshot.docs.map(doc => doc.data() as DailyCalculation);

        // Client-side filtering for current month
        const dailyCalculations = allCalculations.filter(calc =>
            calc.date && calc.date.startsWith(currentMonth)
        );

        const totalEarnings = dailyCalculations.reduce((sum, calc) => sum + calc.netAmount, 0);
        const shiftsWorked = dailyCalculations.length;

        return {
            totalEarnings: monthlyPayment?.grossAmount || totalEarnings,
            shiftsWorked,
            targetShifts: 20, // Bu değer settings'den gelebilir
            pendingPayments: monthlyPayment?.isPaid ? 0 : (monthlyPayment?.netAmount || 0)
        };
    } catch (error) {
        console.error('Error fetching current month stats:', error);
        return {
            totalEarnings: 0,
            shiftsWorked: 0,
            targetShifts: 20,
            pendingPayments: 0
        };
    }
};
