export interface DailyPayment {
    id?: string;
    userId: string;
    date: string; // YYYY-MM-DD
    shiftId: number;
    shiftName: string;
    participantCount: number;
    calculatedAmount: number;
    deductionsApplied: number;
    netAmount: number;
    createdAt?: Date;
}