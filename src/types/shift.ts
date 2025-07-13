export interface Shift {
    id: number;
    name: string;
    startHour: number;     // 0-23
    startMinute: number;   // 0-59
    endHour: number;
    endMinute: number;
    hourlyRate: number;
    baseParticipationFee: number;
    maxParticipant: 2;     // Tek kişi veya iki kişi
    createdAt?: Date;
}